# Expense Tracker

A full-stack expense tracking application built with React TypeScript, FastAPI, and SQLite.

## Features

- 🔐 **User Authentication** - Secure registration and login with JWT tokens
- 💰 **Expense Management** - Create, read, update, and delete expenses with ease
- 📊 **Advanced Analytics** - Interactive pie charts and line graphs for expense visualization
- 📅 **Time-Based Filtering** - View expenses by week, bi-monthly (cutoff), month, or all time
- 📈 **Expense Trends** - Track spending patterns with 30-day daily trends and 6-month monthly trends
- 🔄 **Period Comparison** - Compare current week vs last week, and current month vs last month
- 📱 **Responsive Design** - Modern, mobile-friendly UI built with shadcn/ui and TailwindCSS
- 🎨 **Beautiful Interface** - Stunning gradient backgrounds, smooth animations, and glass-morphism effects
- 💫 **Smooth Animations** - Delightful micro-interactions and transitions throughout the app
- 🌓 **Dark Mode** - Beautiful dark theme with smooth transitions and persistent preference
- 📉 **Daily Averages** - Automatic calculation of daily spending averages
- 🎯 **Category Insights** - Detailed breakdown of expenses by category with counts and totals

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **shadcn/ui** for beautiful components
- **TailwindCSS** for styling
- **Recharts** for data visualization
- **Axios** for API calls
- **React Router** for navigation

### Backend
- **FastAPI** for high-performance API
- **SQLAlchemy** for ORM
- **SQLite** for database
- **JWT** for authentication
- **Bcrypt** for password hashing

## Prerequisites

- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **pip** (Python package manager)
- **npm** or **yarn**

## Installation

### 1. Clone the Repository

```bash
cd expense-tracker
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create a virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install
```

## Running the Application

### 1. Start the Backend Server

```bash
# From the backend directory
cd backend

# Activate virtual environment if not already activated
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Run the server
python main.py
```

The backend API will be available at `http://localhost:8000`

You can access the API documentation at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### 2. Start the Frontend Development Server

```bash
# From the frontend directory (in a new terminal)
cd frontend

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Usage

1. **Register a New Account**
   - Navigate to `http://localhost:5173`
   - Click "Sign up" and create a new account
   - Enter your email, username, and password

2. **Login**
   - Use your credentials to log in
   - You'll be redirected to the dashboard

3. **Add Expenses**
   - Click the "Add Expense" button
   - Fill in the expense details (title, amount, category, date, description)
   - Click "Add Expense" to save

4. **Filter by Time Period**
   - Click on "This Week", "Bi-Monthly", "This Month", or "All Time" to filter expenses
   - Statistics automatically update based on selected period

5. **Manage Expenses**
   - View all your expenses in the list
   - Edit expenses by clicking the pencil icon
   - Delete expenses by clicking the trash icon
   - Expenses animate smoothly when added or updated

6. **View Advanced Analytics**
   - Check the summary cards for total expenses, count, daily average, and weekly totals
   - Compare current week vs last week with percentage changes
   - Compare current month vs last month with percentage changes
   - View the pie chart to see expense distribution by category
   - Analyze the 30-day spending trend line chart
   - Track your spending patterns over time

## Project Structure

```
expense-tracker/
├── backend/
│   ├── main.py              # FastAPI application entry point
│   ├── database.py          # Database configuration
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── auth.py              # Authentication logic
│   ├── requirements.txt     # Python dependencies
│   └── expense_tracker.db   # SQLite database (created on first run)
│
└── frontend/
    ├── src/
    │   ├── components/      # React components
    │   │   ├── ui/          # shadcn/ui components
    │   │   ├── ExpenseDialog.tsx
    │   │   └── ExpenseList.tsx
    │   ├── contexts/        # React contexts
    │   │   └── AuthContext.tsx
    │   ├── lib/             # Utilities and API
    │   │   ├── api.ts
    │   │   └── utils.ts
    │   ├── pages/           # Page components
    │   │   ├── Dashboard.tsx
    │   │   ├── Login.tsx
    │   │   └── Register.tsx
    │   ├── App.tsx          # Main App component
    │   ├── main.tsx         # Entry point
    │   └── index.css        # Global styles
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    └── vite.config.ts
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get access token
- `GET /api/auth/me` - Get current user info

### Expenses
- `GET /api/expenses` - Get all expenses for current user
- `GET /api/expenses/{id}` - Get a specific expense
- `POST /api/expenses` - Create a new expense
- `PUT /api/expenses/{id}` - Update an expense
- `DELETE /api/expenses/{id}` - Delete an expense

### Statistics & Analytics
- `GET /api/expenses/stats/summary?period={week|month|bimonthly|all}` - Get expense summary with time filtering
- `GET /api/expenses/stats/trends` - Get 6-month monthly trends and 30-day daily trends
- `GET /api/expenses/stats/comparison` - Compare current vs previous week/month with percentage changes

## Security Notes

⚠️ **Important**: This application uses a hardcoded secret key in `backend/auth.py`. For production use, you should:

1. Change the `SECRET_KEY` in `backend/auth.py` to a secure random string
2. Use environment variables for sensitive configuration
3. Enable HTTPS
4. Implement rate limiting
5. Add input validation and sanitization

## 🚀 Deployment

### Quick Deploy with Docker

```bash
# One command to run everything!
docker-compose up -d
```

Your app is now running:
- Frontend: http://localhost
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

See [DOCKER_QUICKSTART.md](DOCKER_QUICKSTART.md) for details.

### Deploy to Vercel + Railway (Free)

**Frontend on Vercel:**
```bash
cd frontend
vercel --prod
```

**Backend on Railway:**
- Push to GitHub
- Import to Railway
- Auto-deploys!

See [VERCEL_DEPLOY.md](VERCEL_DEPLOY.md) for step-by-step guide.

### Full Deployment Options

See [DEPLOYMENT.md](DEPLOYMENT.md) for:
- Docker deployment
- Vercel + Railway setup
- VPS deployment
- Production best practices

## Troubleshooting

### Backend Issues

- **Database errors**: Delete `expense_tracker.db` and restart the server to recreate the database
- **Port already in use**: Change the port in `backend/main.py` (default is 8000)
- **Module not found**: Ensure virtual environment is activated and dependencies are installed

### Frontend Issues

- **CORS errors**: Ensure backend is running and CORS is configured correctly in `backend/main.py`
- **API connection failed**: Check that backend is running on `http://localhost:8000`
- **Build errors**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
