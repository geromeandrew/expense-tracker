# 🚀 Deployment Guide

This guide covers multiple deployment options for the Expense Tracker application.

## Table of Contents

1. [Docker Deployment](#docker-deployment)
2. [Vercel Deployment](#vercel-deployment)
3. [Traditional Deployment](#traditional-deployment)
4. [Environment Variables](#environment-variables)
5. [Production Considerations](#production-considerations)

---

## 🐳 Docker Deployment

### Prerequisites

- Docker installed ([Get Docker](https://docs.docker.com/get-docker/))
- Docker Compose installed (included with Docker Desktop)

### Quick Start with Docker Compose

The easiest way to run the entire application:

```bash
# From the project root
docker-compose up -d
```

This will:
- Build both frontend and backend images
- Start both services
- Frontend available at `http://localhost:80`
- Backend API at `http://localhost:8000`
- API docs at `http://localhost:8000/docs`

### Stop the Application

```bash
docker-compose down
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Rebuild After Changes

```bash
docker-compose up -d --build
```

### Individual Docker Commands

#### Backend Only

```bash
cd backend

# Build
docker build -t expense-tracker-backend .

# Run
docker run -d \
  -p 8000:8000 \
  -v $(pwd)/data:/app/data \
  --name expense-backend \
  expense-tracker-backend
```

#### Frontend Only

```bash
cd frontend

# Build
docker build -t expense-tracker-frontend .

# Run
docker run -d \
  -p 80:80 \
  --name expense-frontend \
  expense-tracker-frontend
```

### Docker Production Tips

1. **Use Multi-Stage Builds** ✅ (Already implemented)
2. **Minimize Image Size** ✅ (Using Alpine Linux)
3. **Health Checks** ✅ (Configured in Dockerfile)
4. **Volume Mounts** - Database persists in `./backend/data`
5. **Environment Variables** - Configure via docker-compose.yml

---

## ☁️ Vercel Deployment

Vercel is perfect for the frontend, but has limitations for the backend (serverless functions).

### Frontend Deployment on Vercel

#### Option 1: Using Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

3. **Login to Vercel**
   ```bash
   vercel login
   ```

4. **Deploy**
   ```bash
   vercel
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

#### Option 2: Using Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the `frontend` directory as root
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Configure Environment Variables**
   - Add `VITE_API_URL` with your backend URL
   - Example: `https://your-backend.railway.app`

4. **Deploy**
   - Click "Deploy"
   - Your app will be live at `https://your-app.vercel.app`

### Backend Deployment Options

⚠️ **Important**: Vercel's serverless functions have limitations for FastAPI applications with SQLite. Consider these alternatives:

#### Recommended Backend Hosting Options

1. **Railway.app** (Easiest)
   - Free tier available
   - Supports SQLite
   - Simple deployment
   - [Deploy to Railway](https://railway.app)

2. **Render.com**
   - Free tier available
   - PostgreSQL support
   - Auto-deploy from GitHub
   - [Deploy to Render](https://render.com)

3. **Fly.io**
   - Free tier available
   - Supports Docker
   - Global deployment
   - [Deploy to Fly](https://fly.io)

4. **DigitalOcean App Platform**
   - $5/month minimum
   - Full Docker support
   - Managed database options

### Railway Deployment (Recommended for Backend)

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login**
   ```bash
   railway login
   ```

3. **Initialize Project**
   ```bash
   cd backend
   railway init
   ```

4. **Deploy**
   ```bash
   railway up
   ```

5. **Set Environment Variables**
   ```bash
   railway variables set SECRET_KEY=your-secret-key-here
   ```

6. **Get Your URL**
   ```bash
   railway domain
   ```

7. **Update Frontend**
   - Update `VITE_API_URL` in Vercel to your Railway backend URL

---

## 🖥️ Traditional Deployment

### VPS Deployment (Ubuntu/Debian)

#### Backend Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Python
sudo apt install python3.11 python3.11-venv python3-pip -y

# Clone repository
git clone <your-repo-url>
cd expense-tracker/backend

# Create virtual environment
python3.11 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Install process manager
pip install gunicorn

# Run with Gunicorn
gunicorn main:app \
  --workers 4 \
  --worker-class uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8000 \
  --daemon
```

#### Frontend Setup

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Build frontend
cd ../frontend
npm install
npm run build

# Install Nginx
sudo apt install nginx -y

# Copy build files
sudo cp -r dist/* /var/www/html/

# Configure Nginx (see nginx.conf)
sudo nano /etc/nginx/sites-available/default

# Restart Nginx
sudo systemctl restart nginx
```

#### Nginx Configuration for VPS

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;

    # Frontend
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API proxy
    location /api {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal is configured automatically
```

#### Systemd Service for Backend

Create `/etc/systemd/system/expense-tracker.service`:

```ini
[Unit]
Description=Expense Tracker Backend
After=network.target

[Service]
Type=notify
User=www-data
WorkingDirectory=/path/to/expense-tracker/backend
Environment="PATH=/path/to/expense-tracker/backend/venv/bin"
ExecStart=/path/to/expense-tracker/backend/venv/bin/gunicorn main:app \
    --workers 4 \
    --worker-class uvicorn.workers.UvicornWorker \
    --bind 0.0.0.0:8000
ExecReload=/bin/kill -s HUP $MAINPID
KillMode=mixed
TimeoutStopSec=5
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

Enable and start:

```bash
sudo systemctl enable expense-tracker
sudo systemctl start expense-tracker
sudo systemctl status expense-tracker
```

---

## 🔐 Environment Variables

### Backend Environment Variables

Create `.env` file in `backend/` directory:

```env
# Security
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Database
DATABASE_URL=sqlite:///./expense_tracker.db

# CORS (adjust for your frontend URL)
ALLOWED_ORIGINS=http://localhost:5173,https://your-app.vercel.app

# Optional: Email notifications
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASSWORD=your-app-password
```

### Frontend Environment Variables

Create `.env` file in `frontend/` directory:

```env
VITE_API_URL=http://localhost:8000
```

For production:

```env
VITE_API_URL=https://your-backend-url.com
```

---

## 🛡️ Production Considerations

### Security Checklist

- [ ] Change `SECRET_KEY` in backend
- [ ] Use environment variables for sensitive data
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Use PostgreSQL instead of SQLite for production
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Enable security headers
- [ ] Regular security updates
- [ ] Implement logging and monitoring

### Database Migration (SQLite to PostgreSQL)

For production, consider PostgreSQL:

1. **Install PostgreSQL driver**
   ```bash
   pip install psycopg2-binary
   ```

2. **Update `database.py`**
   ```python
   SQLALCHEMY_DATABASE_URL = os.getenv(
       "DATABASE_URL",
       "postgresql://user:password@localhost/expense_tracker"
   )
   ```

3. **Migrate data** using tools like `pgloader` or manual export/import

### Performance Optimization

1. **Backend**
   - Use connection pooling
   - Implement caching (Redis)
   - Add database indexes
   - Use CDN for static assets

2. **Frontend**
   - Enable gzip compression ✅
   - Optimize images
   - Lazy load components
   - Use code splitting

3. **Database**
   - Regular backups
   - Query optimization
   - Proper indexing

### Monitoring

Consider adding:

- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Google Analytics** - Usage analytics
- **Uptime Robot** - Uptime monitoring

### Backup Strategy

```bash
# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"

# Backup database
cp /app/data/expense_tracker.db $BACKUP_DIR/expense_tracker_$DATE.db

# Keep only last 30 days
find $BACKUP_DIR -name "expense_tracker_*.db" -mtime +30 -delete
```

---

## 📊 Deployment Comparison

| Platform | Frontend | Backend | Database | Cost | Difficulty |
|----------|----------|---------|----------|------|------------|
| **Docker** | ✅ | ✅ | ✅ | Free (self-host) | Easy |
| **Vercel + Railway** | ✅ | ✅ | ✅ | Free tier | Easy |
| **VPS** | ✅ | ✅ | ✅ | $5-10/mo | Medium |
| **AWS** | ✅ | ✅ | ✅ | Pay-as-you-go | Hard |

### Recommended Setup

**For Development:**
- Docker Compose (easiest)

**For Production (Free):**
- Frontend: Vercel
- Backend: Railway.app
- Database: Railway PostgreSQL

**For Production (Paid):**
- VPS with Docker
- Or: DigitalOcean App Platform

---

## 🆘 Troubleshooting

### Docker Issues

**Port already in use:**
```bash
# Find process using port
netstat -ano | findstr :8000  # Windows
lsof -i :8000                 # Mac/Linux

# Kill process or change port in docker-compose.yml
```

**Permission denied:**
```bash
# Run with sudo (Linux)
sudo docker-compose up -d
```

### Vercel Issues

**Build fails:**
- Check Node version (use 18.x)
- Verify build command
- Check environment variables

**API not connecting:**
- Verify VITE_API_URL is set
- Check CORS settings in backend
- Ensure backend is deployed and running

### General Issues

**Database not persisting:**
- Check volume mounts in docker-compose.yml
- Verify write permissions

**CORS errors:**
- Add frontend URL to CORS origins in backend
- Check protocol (http vs https)

---

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)
- [Nginx Configuration](https://nginx.org/en/docs/)

---

**Your expense tracker is now ready for the world!** 🌍✨
