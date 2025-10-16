from fastapi import FastAPI, Depends, HTTPException, status, Query
from fastapi.security import OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import timedelta, datetime, date
import models
import schemas
from database import engine, get_db
from auth import (
    authenticate_user,
    create_access_token,
    get_password_hash,
    get_current_user,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Expense Tracker API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Auth endpoints
@app.post("/api/auth/register", response_model=schemas.User, status_code=status.HTTP_201_CREATED)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    # Check if user exists
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already taken")
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    db_user = models.User(
        email=user.email,
        username=user.username,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/api/auth/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/auth/me", response_model=schemas.User)
async def get_me(current_user: models.User = Depends(get_current_user)):
    return current_user

# Expense endpoints
@app.post("/api/expenses", response_model=schemas.Expense, status_code=status.HTTP_201_CREATED)
def create_expense(
    expense: schemas.ExpenseCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_expense = models.Expense(**expense.dict(), user_id=current_user.id)
    db.add(db_expense)
    db.commit()
    db.refresh(db_expense)
    return db_expense

@app.get("/api/expenses", response_model=List[schemas.Expense])
def get_expenses(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    expenses = db.query(models.Expense).filter(
        models.Expense.user_id == current_user.id
    ).order_by(models.Expense.date.desc()).offset(skip).limit(limit).all()
    return expenses

@app.get("/api/expenses/{expense_id}", response_model=schemas.Expense)
def get_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    expense = db.query(models.Expense).filter(
        models.Expense.id == expense_id,
        models.Expense.user_id == current_user.id
    ).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    return expense

@app.put("/api/expenses/{expense_id}", response_model=schemas.Expense)
def update_expense(
    expense_id: int,
    expense_update: schemas.ExpenseUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_expense = db.query(models.Expense).filter(
        models.Expense.id == expense_id,
        models.Expense.user_id == current_user.id
    ).first()
    if not db_expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    
    update_data = expense_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_expense, field, value)
    
    db.commit()
    db.refresh(db_expense)
    return db_expense

@app.delete("/api/expenses/{expense_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_expense = db.query(models.Expense).filter(
        models.Expense.id == expense_id,
        models.Expense.user_id == current_user.id
    ).first()
    if not db_expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    
    db.delete(db_expense)
    db.commit()
    return None

@app.get("/api/expenses/stats/summary")
def get_expense_summary(
    period: Optional[str] = Query(None, regex="^(week|month|bimonthly|all)$"),
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    from sqlalchemy import func, and_
    
    # Build base query
    query = db.query(models.Expense).filter(models.Expense.user_id == current_user.id)
    
    # Apply date filters based on period
    now = datetime.utcnow()
    if period == "week":
        start = now - timedelta(days=7)
        query = query.filter(models.Expense.date >= start)
    elif period == "month":
        start = now - timedelta(days=30)
        query = query.filter(models.Expense.date >= start)
    elif period == "bimonthly":
        # Bi-monthly: 15 days
        start = now - timedelta(days=15)
        query = query.filter(models.Expense.date >= start)
    elif start_date and end_date:
        start = datetime.fromisoformat(start_date.replace('Z', '+00:00'))
        end = datetime.fromisoformat(end_date.replace('Z', '+00:00'))
        query = query.filter(and_(models.Expense.date >= start, models.Expense.date <= end))
    
    # Calculate statistics
    expenses = query.all()
    total = sum(e.amount for e in expenses)
    count = len(expenses)
    
    # Group by category
    by_category = db.query(
        models.Expense.category,
        func.sum(models.Expense.amount).label('total'),
        func.count(models.Expense.id).label('count')
    ).filter(models.Expense.id.in_([e.id for e in expenses] if expenses else [0]))\
     .group_by(models.Expense.category).all()
    
    # Calculate daily average
    if period == "week":
        days = 7
    elif period == "month":
        days = 30
    elif period == "bimonthly":
        days = 15
    else:
        days = (now - min([e.date for e in expenses], default=now)).days + 1 if expenses else 1
    
    daily_average = total / days if days > 0 else 0
    
    return {
        "total": total,
        "count": count,
        "daily_average": daily_average,
        "period": period or "all",
        "by_category": [{"category": cat, "total": float(total), "count": count} for cat, total, count in by_category]
    }

@app.get("/api/expenses/stats/trends")
def get_expense_trends(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    from sqlalchemy import func, extract
    
    # Last 6 months trend
    now = datetime.utcnow()
    six_months_ago = now - timedelta(days=180)
    
    monthly_data = db.query(
        extract('year', models.Expense.date).label('year'),
        extract('month', models.Expense.date).label('month'),
        func.sum(models.Expense.amount).label('total'),
        func.count(models.Expense.id).label('count')
    ).filter(
        models.Expense.user_id == current_user.id,
        models.Expense.date >= six_months_ago
    ).group_by(
        extract('year', models.Expense.date),
        extract('month', models.Expense.date)
    ).order_by(
        extract('year', models.Expense.date),
        extract('month', models.Expense.date)
    ).all()
    
    # Last 30 days daily trend
    thirty_days_ago = now - timedelta(days=30)
    daily_data = db.query(
        func.date(models.Expense.date).label('date'),
        func.sum(models.Expense.amount).label('total'),
        func.count(models.Expense.id).label('count')
    ).filter(
        models.Expense.user_id == current_user.id,
        models.Expense.date >= thirty_days_ago
    ).group_by(
        func.date(models.Expense.date)
    ).order_by(
        func.date(models.Expense.date)
    ).all()
    
    return {
        "monthly": [{"year": int(y), "month": int(m), "total": float(t), "count": c} for y, m, t, c in monthly_data],
        "daily": [{"date": str(d), "total": float(t), "count": c} for d, t, c in daily_data]
    }

@app.get("/api/expenses/stats/comparison")
def get_expense_comparison(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    from sqlalchemy import func
    
    now = datetime.utcnow()
    
    # This week vs last week
    this_week_start = now - timedelta(days=7)
    last_week_start = now - timedelta(days=14)
    
    this_week = db.query(func.sum(models.Expense.amount)).filter(
        models.Expense.user_id == current_user.id,
        models.Expense.date >= this_week_start
    ).scalar() or 0
    
    last_week = db.query(func.sum(models.Expense.amount)).filter(
        models.Expense.user_id == current_user.id,
        models.Expense.date >= last_week_start,
        models.Expense.date < this_week_start
    ).scalar() or 0
    
    # This month vs last month
    this_month_start = now - timedelta(days=30)
    last_month_start = now - timedelta(days=60)
    
    this_month = db.query(func.sum(models.Expense.amount)).filter(
        models.Expense.user_id == current_user.id,
        models.Expense.date >= this_month_start
    ).scalar() or 0
    
    last_month = db.query(func.sum(models.Expense.amount)).filter(
        models.Expense.user_id == current_user.id,
        models.Expense.date >= last_month_start,
        models.Expense.date < this_month_start
    ).scalar() or 0
    
    # Calculate percentage changes
    week_change = ((this_week - last_week) / last_week * 100) if last_week > 0 else 0
    month_change = ((this_month - last_month) / last_month * 100) if last_month > 0 else 0
    
    return {
        "this_week": float(this_week),
        "last_week": float(last_week),
        "week_change": float(week_change),
        "this_month": float(this_month),
        "last_month": float(last_month),
        "month_change": float(month_change)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
