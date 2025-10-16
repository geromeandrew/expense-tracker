# ☁️ Vercel Deployment Guide

Deploy your expense tracker frontend to Vercel in minutes!

## 🎯 What We're Deploying

- **Frontend**: Vercel (Free)
- **Backend**: Railway.app (Free tier)
- **Database**: Railway PostgreSQL (Free tier)

## 📋 Prerequisites

- GitHub account
- Vercel account ([Sign up free](https://vercel.com/signup))
- Railway account ([Sign up free](https://railway.app))

---

## Part 1: Deploy Backend to Railway 🚂

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"

# Create repo on GitHub, then:
git remote add origin https://github.com/yourusername/expense-tracker.git
git push -u origin main
```

### Step 2: Deploy to Railway

1. **Go to [Railway.app](https://railway.app)**
2. **Click "Start a New Project"**
3. **Select "Deploy from GitHub repo"**
4. **Choose your expense-tracker repository**
5. **Select the `backend` directory as root**
6. **Railway will auto-detect Python and deploy!**

### Step 3: Configure Environment Variables

In Railway dashboard:

1. Click on your project
2. Go to "Variables" tab
3. Add these variables:

```env
SECRET_KEY=your-super-secret-key-here-change-this
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Step 4: Add PostgreSQL Database (Optional but Recommended)

1. In Railway dashboard, click "New"
2. Select "Database" → "PostgreSQL"
3. Railway will create a database and set `DATABASE_URL` automatically

### Step 5: Update Backend for PostgreSQL

If using PostgreSQL, update `backend/requirements.txt`:

```txt
# Add this line
psycopg2-binary==2.9.9
```

Update `backend/database.py`:

```python
import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Use PostgreSQL in production, SQLite in development
SQLALCHEMY_DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "sqlite:///./expense_tracker.db"
)

# Fix for Railway's postgres:// URL
if SQLALCHEMY_DATABASE_URL.startswith("postgres://"):
    SQLALCHEMY_DATABASE_URL = SQLALCHEMY_DATABASE_URL.replace(
        "postgres://", "postgresql://", 1
    )

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

### Step 6: Get Your Backend URL

1. In Railway dashboard, click "Settings"
2. Under "Domains", click "Generate Domain"
3. Copy your URL (e.g., `https://your-app.up.railway.app`)

**Save this URL! You'll need it for the frontend.**

---

## Part 2: Deploy Frontend to Vercel 🔺

### Method 1: Using Vercel Dashboard (Easiest)

#### Step 1: Import Project

1. **Go to [Vercel Dashboard](https://vercel.com/dashboard)**
2. **Click "Add New..." → "Project"**
3. **Import your GitHub repository**
4. **Configure project:**
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

#### Step 2: Add Environment Variables

In Vercel project settings:

1. Go to "Settings" → "Environment Variables"
2. Add:

```
Name: VITE_API_URL
Value: https://your-backend.up.railway.app
```

(Use your Railway backend URL from Part 1, Step 6)

#### Step 3: Deploy!

1. Click "Deploy"
2. Wait 2-3 minutes
3. Your app is live! 🎉

You'll get a URL like: `https://expense-tracker-xyz.vercel.app`

### Method 2: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend
cd frontend

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name? expense-tracker
# - Directory? ./
# - Override settings? No

# Set environment variable
vercel env add VITE_API_URL production
# Enter your Railway backend URL

# Deploy to production
vercel --prod
```

---

## Part 3: Update CORS Settings 🔒

Your backend needs to allow requests from your Vercel frontend.

### Update Backend CORS

Edit `backend/main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "https://your-app.vercel.app",  # Add your Vercel URL
        "https://*.vercel.app",          # Allow all Vercel preview deployments
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Push changes:

```bash
git add .
git commit -m "Update CORS for Vercel"
git push
```

Railway will auto-deploy the update!

---

## 🎉 You're Live!

Your expense tracker is now deployed:

- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-app.up.railway.app`
- **API Docs**: `https://your-app.up.railway.app/docs`

## 🔄 Continuous Deployment

Both Vercel and Railway support automatic deployments:

- **Push to `main` branch** → Auto-deploy to production
- **Push to other branches** → Auto-deploy preview environments

## 📊 Monitoring

### Vercel Analytics

1. Go to your project in Vercel
2. Click "Analytics" tab
3. Enable Web Analytics (free)

### Railway Logs

1. Go to your project in Railway
2. Click "Deployments" tab
3. View real-time logs

## 💰 Cost Breakdown

### Free Tier Limits

**Vercel:**
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Preview deployments

**Railway:**
- ✅ $5 free credit/month
- ✅ 500 hours execution time
- ✅ 1GB RAM
- ✅ PostgreSQL database

**Total Cost: $0/month** for personal use! 🎊

### When You Outgrow Free Tier

**Vercel Pro**: $20/month
- More bandwidth
- Team collaboration
- Advanced analytics

**Railway Pro**: $20/month
- More resources
- Priority support
- Better performance

---

## 🔧 Troubleshooting

### Frontend Can't Connect to Backend

**Check:**
1. ✅ VITE_API_URL is set correctly in Vercel
2. ✅ Backend URL is accessible (visit `/docs`)
3. ✅ CORS is configured with Vercel URL
4. ✅ Backend is running (check Railway logs)

**Fix:**
```bash
# Update environment variable in Vercel
vercel env add VITE_API_URL production
# Enter correct Railway URL

# Redeploy
vercel --prod
```

### Database Connection Errors

**Check Railway logs:**
```
Error: could not connect to database
```

**Fix:**
1. Ensure PostgreSQL is added to Railway project
2. Check `DATABASE_URL` is set automatically
3. Verify database.py has PostgreSQL support

### Build Fails on Vercel

**Common issues:**

1. **Wrong Node version**
   - Add `.nvmrc` file with `18` in frontend directory

2. **Missing dependencies**
   ```bash
   cd frontend
   npm install
   git add package-lock.json
   git commit -m "Update dependencies"
   git push
   ```

3. **Build command wrong**
   - Verify in Vercel settings: `npm run build`

### CORS Errors in Browser Console

```
Access to fetch at 'https://backend.railway.app' from origin 'https://app.vercel.app' 
has been blocked by CORS policy
```

**Fix:**
Update `backend/main.py` CORS settings and push to GitHub.

---

## 🚀 Advanced: Custom Domain

### Add Custom Domain to Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `myexpenseapp.com`)
3. Follow DNS configuration instructions
4. Vercel handles SSL automatically!

### Add Custom Domain to Railway

1. Go to Project Settings → Domains
2. Add your domain (e.g., `api.myexpenseapp.com`)
3. Update DNS records
4. Update CORS and frontend API URL

---

## 📚 Next Steps

- [ ] Set up monitoring (Sentry, LogRocket)
- [ ] Configure custom domain
- [ ] Set up database backups
- [ ] Add email notifications
- [ ] Implement rate limiting
- [ ] Add more features!

---

## 🆘 Need Help?

**Vercel Support:**
- [Documentation](https://vercel.com/docs)
- [Community](https://github.com/vercel/vercel/discussions)

**Railway Support:**
- [Documentation](https://docs.railway.app)
- [Discord](https://discord.gg/railway)

---

**Congratulations! Your expense tracker is live on the internet!** 🌍✨

Share it with friends and start tracking expenses together!
