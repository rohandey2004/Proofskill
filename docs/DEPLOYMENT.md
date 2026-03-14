# Deployment Guide

## Prerequisites

- Node.js v18+ installed
- npm or yarn package manager
- MetaMask or compatible Web3 wallet
- GitHub account (for version control)
- AWS/Azure/DigitalOcean account (for hosting)

## Local Development Setup

### 1. Clone and Install

```bash
# Clone repository
git clone <repository-url>
cd ProofSkill

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install

# Install smart contract dependencies
cd ../contracts
npm install
```

### 2. Environment Variables

**Frontend (.env)**
```bash
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_POLYGON_RPC=https://rpc-mumbai.maticvigil.com
```

**Backend (.env)**
```bash
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/proofskill
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=0x...
IPFS_API_KEY=your_pinata_key
IPFS_API_SECRET=your_pinata_secret
JWT_SECRET=your_secret_key
```

**Contracts (.env)**
```bash
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=0x...
POLYGONSCAN_API_KEY=your_key
```

### 3. Start Development Servers

**Terminal 1 - Frontend**
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

**Terminal 2 - Backend**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 3 - Smart Contracts (optional)**
```bash
cd contracts
npx hardhat node
# Runs local Hardhat node on http://localhost:8545
```

## Smart Contract Deployment

### Deploy to Mumbai Testnet

```bash
cd contracts

# Compile
npx hardhat compile

# Deploy to Mumbai
npx hardhat run scripts/deploy.js --network polygonMumbai

# Verify contracts (optional)
npx hardhat verify --network polygonMumbai <CONTRACT_ADDRESS>
```

### Deploy to Polygon Mainnet

```bash
# Update .env with mainnet settings
POLYGON_RPC_URL=https://polygon-rpc.com

# Deploy
npx hardhat run scripts/deploy.js --network polygon

# Verify
npx hardhat verify --network polygon <CONTRACT_ADDRESS>
```

After deployment, save the contract addresses and update them in:
- `backend/.env`
- `frontend/.env`

## Backend Deployment

### Option 1: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create proofskill-backend

# Set environment variables
heroku config:set POLYGON_RPC_URL=https://polygon-rpc.com
heroku config:set PRIVATE_KEY=0x...
# ... set all variables

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Option 2: AWS EC2

```bash
# SSH into instance
ssh -i key.pem ec2-user@instance-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repo
git clone <repo-url>
cd ProofSkill/backend

# Install dependencies
npm install

# Create .env file
nano .env
# Paste environment variables

# Install PM2 (process manager)
npm install -g pm2

# Start app
pm2 start src/server.js --name "proofskill"

# Save PM2 config
pm2 save

# Setup auto-restart on reboot
pm2 startup
```

### Option 3: DigitalOcean App Platform

```bash
# Create app.yaml
cat > app.yaml << EOF
name: proofskill-backend
services:
- name: api
  github:
    repo: your-username/proofskill
    branch: main
  build_command: npm install
  run_command: npm start
  http_port: 5000
EOF

# Deploy
doctl apps create --spec app.yaml
```

## Frontend Deployment

### Option 1: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel

# Set environment variables in Vercel dashboard
# Follow prompts to connect GitHub repo
```

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd frontend
netlify deploy --prod --dir=dist

# Or connect GitHub repo for auto-deploy
netlify init
```

### Option 3: AWS S3 + CloudFront

```bash
# Build
cd frontend
npm run build

# Create S3 bucket
aws s3 mb s3://proofskill-frontend

# Upload build
aws s3 sync dist/ s3://proofskill-frontend --delete

# Create CloudFront distribution
# Use AWS Console or CLI
```

## Database Setup

### PostgreSQL

**Local Development:**
```bash
# Install PostgreSQL
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql
# Windows: Download installer

# Create database
createdb proofskill

# Create tables (if using migrations)
# npm run migrate
```

**Production (AWS RDS):**
```bash
# Create RDS instance in AWS Console
# Get connection string:
# postgresql://user:password@endpoint:5432/proofskill

# Update backend .env
DATABASE_URL=postgresql://...
```

## IPFS Setup

### Using Pinata (Recommended)

1. Create account at https://pinata.cloud
2. Generate API keys
3. Add to environment variables:
   ```
   IPFS_API_KEY=your_key
   IPFS_API_SECRET=your_secret
   ```

### Using Infura

1. Create account at https://infura.io
2. Create IPFS project
3. Get credentials and update .env

## Domain & SSL

```bash
# Buy domain (GoDaddy, Namecheap, etc.)

# Point DNS to your server/CDN

# Setup SSL certificate (Let's Encrypt)
sudo certbot certonly --standalone -d yourdomain.com

# Update backend to use HTTPS
# Express auto-redirect: app.use((req, res, next) => {
#   if (!req.secure) res.redirect('https://' + req.get('host') + req.url);
#   next();
# })
```

## Monitoring & Logging

### Backend Monitoring

```bash
# Using PM2
pm2 logs proofskill
pm2 monit

# Or setup monitoring service
npm install datadog
```

### Error Tracking

```bash
# Setup Sentry
npm install @sentry/node

# In backend code:
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "your-dsn" });
```

## Continuous Integration

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd backend && npm install
          cd ../frontend && npm install
      
      - name: Build frontend
        run: cd frontend && npm run build
      
      - name: Deploy to Vercel
        run: vercel deploy --prod --token ${{ secrets.VERCEL_TOKEN }}
      
      - name: Deploy to Heroku
        run: git push heroku main
```

## Post-Deployment Checklist

- [ ] Smart contracts deployed and verified
- [ ] Contract addresses updated in all environments
- [ ] Database initialized and backed up
- [ ] Environment variables configured
- [ ] IPFS integration tested
- [ ] Frontend & backend deployed
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Monitoring setup
- [ ] Error tracking enabled
- [ ] Rate limiting configured
- [ ] Backup system in place
- [ ] Documentation updated
- [ ] Team notified

## Troubleshooting

### Frontend won't connect to backend
```bash
# Check backend is running
curl http://localhost:5000/api/health

# Check CORS headers
# Backend should have: app.use(cors())
```

### Smart contract transactions failing
```bash
# Check gas limit
# Check account has ETH/MATIC
# Check contract is deployed at correct address
```

### IPFS uploads slow
```bash
# Use Pinata gateway
# Enable CDN
# Consider IPFS cluster
```

## Security Hardening

1. **Keep dependencies updated**
   ```bash
   npm audit
   npm audit fix
   ```

2. **Setup firewall**
   ```bash
   sudo ufw enable
   sudo ufw allow 22,80,443/tcp
   ```

3. **Rate limiting**
   ```bash
   npm install express-rate-limit
   ```

4. **Regular backups**
   ```bash
   # Backup database daily
   # Backup code to GitHub
   ```

5. **Monitor logs**
   ```bash
   # Setup log aggregation (ELK, Datadog, etc.)
   ```
