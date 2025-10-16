# 🐳 Docker Quick Start Guide

Get your expense tracker running in under 5 minutes!

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed
- That's it! 🎉

## 🚀 One Command Deployment

```bash
docker-compose up -d
```

That's literally it! Your app is now running:

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 📋 Common Commands

### Start the Application
```bash
docker-compose up -d
```

### Stop the Application
```bash
docker-compose down
```

### View Logs
```bash
# All services
docker-compose logs -f

# Just backend
docker-compose logs -f backend

# Just frontend
docker-compose logs -f frontend
```

### Restart Services
```bash
docker-compose restart
```

### Rebuild After Code Changes
```bash
docker-compose up -d --build
```

### Check Status
```bash
docker-compose ps
```

### Stop and Remove Everything (including volumes)
```bash
docker-compose down -v
```

## 🔍 Troubleshooting

### Port Already in Use

**Problem**: Port 80 or 8000 is already in use

**Solution**: Edit `docker-compose.yml` and change the ports:

```yaml
services:
  backend:
    ports:
      - "8001:8000"  # Change 8000 to 8001
  
  frontend:
    ports:
      - "3000:80"    # Change 80 to 3000
```

### Can't Connect to Backend

**Problem**: Frontend can't reach backend

**Solution**: Make sure both containers are running:

```bash
docker-compose ps
```

Both should show "Up" status.

### Database Not Persisting

**Problem**: Data disappears when restarting

**Solution**: Check that the volume is mounted:

```bash
docker volume ls
```

You should see a volume for the database.

### Permission Denied (Linux)

**Problem**: Permission errors on Linux

**Solution**: Run with sudo:

```bash
sudo docker-compose up -d
```

Or add your user to the docker group:

```bash
sudo usermod -aG docker $USER
# Log out and back in
```

## 🔧 Configuration

### Change Backend Port

Edit `docker-compose.yml`:

```yaml
backend:
  ports:
    - "8001:8000"  # External:Internal
```

### Change Frontend Port

Edit `docker-compose.yml`:

```yaml
frontend:
  ports:
    - "3000:80"  # External:Internal
```

### Persistent Data Location

Database is stored in: `./backend/data/expense_tracker.db`

To backup:
```bash
cp backend/data/expense_tracker.db backup_$(date +%Y%m%d).db
```

## 📊 Resource Usage

Typical resource usage:
- **Backend**: ~100MB RAM
- **Frontend**: ~20MB RAM
- **Total**: ~120MB RAM

Very lightweight! 🪶

## 🎯 Production Deployment

For production, you'll want to:

1. **Use a proper database** (PostgreSQL)
2. **Add SSL/HTTPS**
3. **Use environment variables for secrets**
4. **Set up monitoring**

See [DEPLOYMENT.md](DEPLOYMENT.md) for full production guide.

## 🆘 Need Help?

### Check Container Logs

```bash
# Backend logs
docker-compose logs backend

# Frontend logs
docker-compose logs frontend
```

### Access Container Shell

```bash
# Backend
docker-compose exec backend /bin/sh

# Frontend
docker-compose exec frontend /bin/sh
```

### Restart from Scratch

```bash
# Stop everything
docker-compose down -v

# Remove images
docker-compose down --rmi all

# Start fresh
docker-compose up -d --build
```

## ✅ Verification Checklist

After running `docker-compose up -d`, verify:

- [ ] Frontend loads at http://localhost
- [ ] Backend API docs at http://localhost:8000/docs
- [ ] Can register a new account
- [ ] Can login
- [ ] Can add an expense
- [ ] Data persists after restart

## 🎉 Success!

If all checks pass, you're good to go! Start tracking those expenses! 💰

---

**Pro Tip**: Bookmark http://localhost:8000/docs to explore the API interactively!
