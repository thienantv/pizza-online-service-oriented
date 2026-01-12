# 🍕 Pizza Online - Setup & Deployment Guide

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Local Development Setup](#local-development-setup)
3. [Database Configuration](#database-configuration)
4. [Backend Setup](#backend-setup)
5. [Frontend Setup](#frontend-setup)
6. [Docker Deployment](#docker-deployment)
7. [Production Deployment](#production-deployment)
8. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Minimum Requirements
- **OS**: Windows 10+, macOS 10.14+, Linux (any modern distro)
- **RAM**: 4GB minimum, 8GB recommended
- **Disk Space**: 2GB available
- **Node.js**: 18.0.0 or higher
- **npm**: 8.0.0 or higher
- **MySQL**: 8.0 or higher

### Verify Installation
```bash
# Check Node.js
node --version
# Should show v18.x.x or higher

# Check npm
npm --version
# Should show 8.x.x or higher

# Check MySQL
mysql --version
# Should show 8.x.x or higher
```

---

## Local Development Setup

### Step 1: Clone/Extract Project
```bash
cd d:\DA22TTA\PhatTrienUngDungHuongDichVu\
# Or extract the zip file to this location
```

### Step 2: Database Setup

#### Option A: Direct MySQL
```bash
# On Windows Command Prompt or PowerShell
mysql -u root -p < pizza.sql

# You'll be prompted to enter your MySQL password
# After entering password, the database will be created
```

#### Option B: MySQL Workbench
1. Open MySQL Workbench
2. File → Open SQL Script
3. Select `pizza.sql`
4. Execute (Ctrl + Shift + Enter)
5. Wait for completion

#### Option C: Docker MySQL
```bash
# Create MySQL container
docker run -d \
  --name pizza_mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=pizza_online \
  -p 3306:3306 \
  mysql:8

# Import database
docker exec -i pizza_mysql mysql -u root -proot pizza_online < pizza.sql
```

### Step 3: Environment Configuration

#### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root              # Change to your MySQL password
DB_NAME=pizza_online
JWT_SECRET=your_super_secret_key_change_this
CORS_ORIGIN=http://localhost:5173
PORT=3000
NODE_ENV=development
```

#### Frontend (.env)
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:3000/api
```

---

## Database Configuration

### Default Connection Settings
```javascript
// backend/src/db.js
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'pizza_online',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

### Verify Connection
```bash
# After backend setup, run:
cd backend
node -e "const db = require('./src/db'); db.query('SELECT 1', (err, result) => { if(err) console.error(err); else console.log('✓ Database connected'); });"
```

### Database Structure
```
pizza_online/
├── users (11 columns)
├── categories (3 columns)
├── pizzas (6 columns)
├── pizza_images (4 columns)
├── pizza_sizes (3 columns)
├── carts (3 columns)
├── cart_items (5 columns)
├── orders (6 columns)
├── order_items (5 columns)
├── banners (4 columns)
└── contacts (5 columns)
```

---

## Backend Setup

### Installation

```bash
cd backend

# Install dependencies
npm install

# Verify installation
npm list
```

### Environment Setup

```bash
# Copy example .env
cp .env.example .env

# Edit .env with your settings
# (Use your text editor or follow example above)
```

### Development Server

```bash
# Terminal 1: Start development server
npm run dev

# Output should show:
# ✓ Server running on http://localhost:3000
# ✓ Database connected
# ✓ Socket.IO ready
```

### Production Build

```bash
# Create optimized build
npm run build

# Start production server
npm start
```

### Available Scripts
```json
{
  "dev": "nodemon src/server.js",
  "start": "node src/server.js",
  "build": "echo 'No build needed for Node.js'"
}
```

### Verify Backend
```bash
# In another terminal, test API
curl http://localhost:3000/health

# Expected response:
# {"status":"OK","timestamp":"2024-01-12T..."}
```

---

## Frontend Setup

### Installation

```bash
cd frontend

# Install dependencies
npm install

# Verify installation
npm list
```

### Environment Setup

```bash
# Copy example .env
cp .env.example .env

# Verify VITE_API_BASE_URL points to backend
# Default: http://localhost:3000/api
```

### Development Server

```bash
# Terminal 2: Start development server
npm run dev

# Output should show:
# VITE v4.x.x ready in xxx ms
# ➜  Local:   http://localhost:5173/
# ➜  Press h to show help
```

### Production Build

```bash
# Create optimized build
npm run build

# Preview build
npm run preview
```

### Available Scripts
```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

### Access Application
```
Frontend: http://localhost:5173
Admin:    http://localhost:5173/admin
```

---

## Docker Deployment

### Prerequisites
- Docker Desktop installed
- Docker Compose installed
- Ports 3000, 5173, 3306 available

### Quick Start with Docker Compose

```bash
# In project root directory
docker-compose up

# Expected output:
# pizza_mysql    | ready for connections
# pizza_backend  | Server running on port 3000
# pizza_frontend | ready for connections
```

### Docker Compose Configuration

```yaml
# docker-compose.yml includes:
services:
  mysql:       # MySQL 8 database
  backend:     # Node.js Express API
  frontend:    # React Vite app
```

### Service Ports
- MySQL: 3306
- Backend API: 3000
- Frontend: 5173

### Access with Docker
```
Frontend:  http://localhost:5173
Backend:   http://localhost:3000
API:       http://localhost:3000/api
```

### Docker Commands

```bash
# Start services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql

# Rebuild images
docker-compose up --build

# Remove all containers and volumes
docker-compose down -v
```

### Build Individual Images

```bash
# Backend image
docker build -t pizza-backend ./backend

# Frontend image
docker build -t pizza-frontend ./frontend

# Run containers
docker run -d -p 3000:3000 pizza-backend
docker run -d -p 5173:5173 pizza-frontend
```

---

## Production Deployment

### Pre-deployment Checklist
- [ ] Environment variables configured
- [ ] Database backed up
- [ ] CORS origins updated
- [ ] JWT_SECRET changed to strong value
- [ ] SSL certificates ready (for HTTPS)
- [ ] API rate limiting configured
- [ ] Error logging enabled
- [ ] Monitoring setup

### Backend Deployment (PM2)

```bash
# Install PM2 globally
npm install -g pm2

# Navigate to backend
cd backend
npm install --production

# Start with PM2
pm2 start src/server.js --name "pizza-api"

# Monitor
pm2 monit

# View logs
pm2 logs pizza-api

# Save PM2 state
pm2 save

# Auto-restart on boot
pm2 startup
```

### Frontend Deployment (Nginx)

```bash
# Build frontend
cd frontend
npm run build

# Create Nginx config
cat > /etc/nginx/sites-available/pizza {
  server {
    listen 80;
    server_name pizza.example.com;
    root /path/to/frontend/dist;
    index index.html;

    location / {
      try_files $uri /index.html;
    }

    location /api {
      proxy_pass http://localhost:3000/api;
    }
  }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/pizza /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Environment Variables (Production)

```bash
# backend/.env
DB_HOST=production.db.server
DB_USER=pizza_prod_user
DB_PASSWORD=strong_secure_password
DB_NAME=pizza_online_prod
JWT_SECRET=very_long_random_string_here
CORS_ORIGIN=https://pizza.example.com
PORT=3000
NODE_ENV=production

# frontend/.env
VITE_API_BASE_URL=https://api.pizza.example.com
```

### HTTPS Setup (Let's Encrypt)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d pizza.example.com

# Auto-renew
sudo certbot renew --dry-run
```

### Database Backups

```bash
# Daily backup
mysqldump -u root -p pizza_online > /backups/pizza_$(date +%Y%m%d).sql

# Backup script
#!/bin/bash
BACKUP_DIR="/backups/pizza"
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -u root -p pizza_online | gzip > $BACKUP_DIR/pizza_$DATE.sql.gz

# Cron job (daily at 2 AM)
0 2 * * * /usr/local/bin/backup-pizza.sh
```

---

## Troubleshooting

### Backend Issues

#### Port Already in Use
```bash
# Windows - Find process using port 3000
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F

# Linux/Mac - Find and kill process
lsof -i :3000
kill -9 <PID>

# Change port in .env
PORT=3001
```

#### Database Connection Failed
```bash
# Verify MySQL is running
sudo systemctl status mysql

# Start MySQL if stopped
sudo systemctl start mysql

# Check credentials in .env
# Verify database exists
mysql -u root -p -e "SHOW DATABASES;"
```

#### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force
npm install
```

### Frontend Issues

#### Port 5173 Already in Use
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5173
kill -9 <PID>

# Change port in vite.config.js
server: {
  port: 5174
}
```

#### API Connection Failed
```bash
# Verify backend is running
curl http://localhost:3000/health

# Check .env VITE_API_BASE_URL
# Verify backend server.js is started
# Check browser console for CORS errors

# If CORS error:
# Update backend .env CORS_ORIGIN
# Restart backend server
```

#### Build Fails
```bash
# Clear build cache
rm -rf dist
npm run build

# Check Node version
node --version
# Should be 18+

# Check npm version
npm --version
# Should be 8+

# Try clean install
npm cache clean --force
rm -rf node_modules
npm install
npm run build
```

### Docker Issues

#### Container Won't Start
```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend

# Rebuild images
docker-compose up --build

# Remove and restart
docker-compose down
docker-compose up
```

#### Port Binding Error
```bash
# Find process using port
docker ps -a

# Remove conflicting container
docker rm <container_id>

# Or use different port in docker-compose.yml
ports:
  - "3001:3000"  # Changed from 3000:3000
```

### Database Issues

#### Tables Not Created
```bash
# Verify import success
mysql -u root -p pizza_online

# Show tables
SHOW TABLES;

# If empty, reimport
mysql -u root -p pizza_online < pizza.sql
```

#### Incorrect User Credentials
```bash
# List existing users
USE pizza_online;
SELECT email, vai_tro FROM users;

# Add admin user manually
INSERT INTO users (email, mat_khau, ten, vai_tro) VALUES
('admin@pizza.local', '$2a$10$hash', 'Admin', 'admin');
```

---

## Performance Optimization

### Backend
```bash
# Enable caching
# Add Redis for session management
# Implement rate limiting
# Enable compression middleware
```

### Frontend
```bash
# Enable code splitting
# Lazy load components
# Optimize images
# Enable service workers
```

### Database
```bash
# Add indexes on frequently queried columns
# Optimize queries
# Archive old orders
# Regular maintenance
```

---

## Monitoring & Logging

### Backend Logs
```bash
# View logs with PM2
pm2 logs pizza-api

# Enable detailed logging
NODE_ENV=development npm run dev

# Log levels: error, warn, info, debug
```

### Frontend Performance
```bash
# Check browser console
# Use DevTools Performance tab
# Monitor network requests
# Track Core Web Vitals
```

### Database Monitoring
```bash
# Monitor MySQL
mysqladmin -u root -p processlist

# Check slow queries
mysql -u root -p -e "SET GLOBAL slow_query_log = 'ON';"

# View running queries
mysql -u root -p -e "SHOW PROCESSLIST;"
```

---

## Backup & Recovery

### Database Backup
```bash
# Full backup
mysqldump -u root -p pizza_online > backup.sql

# Scheduled backup (cron)
0 0 * * * mysqldump -u root -pPASSWORD pizza_online > /backups/pizza_$(date +\%Y\%m\%d).sql
```

### Database Restore
```bash
# From backup
mysql -u root -p pizza_online < backup.sql

# Point-in-time recovery
# (Requires binary logs enabled)
```

### File Backups
```bash
# Backup uploads directory
tar -czf uploads_backup.tar.gz backend/public/uploads/

# Backup source code
tar -czf pizza_source.tar.gz .
```

---

## Security Hardening

### Backend
```bash
# Use environment variables for secrets
# Enable HTTPS only
# Set security headers
# Implement rate limiting
# Enable CORS selectively
```

### Frontend
```bash
# Use HTTPS
# Enable CSP headers
# Sanitize user input
# Implement CSRF tokens
```

### Database
```bash
# Use strong passwords
# Create limited user accounts
# Enable SSL connections
# Regular security updates
```

---

## Support & Resources

### Helpful Commands
```bash
# Frontend start
cd frontend && npm run dev

# Backend start
cd backend && npm run dev

# Database check
mysql -u root -p -e "SELECT VERSION();"

# API health
curl http://localhost:3000/health
```

### Documentation Files
- `README.md` - Full documentation
- `QUICKSTART.md` - Quick start guide
- `PROJECT_SUMMARY.md` - Project overview
- `COMPLETION_REPORT.md` - Completion details
- `QUICK_REFERENCE.md` - Quick reference

### Getting Help
1. Check error messages carefully
2. Review troubleshooting section above
3. Check documentation files
4. Review console logs
5. Verify environment variables

---

**Last Updated**: January 12, 2026
**Status**: Production Ready
**Version**: 1.0.0
