# Polypulse Market - Deployment Guide

This guide walks you through deploying all components of Polypulse Market to their respective platforms.

## Overview

| Component | Platform | Documentation |
|-----------|----------|---------------|
| Smart Contracts | Polygon Amoy Testnet | [Hardhat Deployment](#1-deploy-smart-contracts) |
| Subgraph | The Graph Studio | [Subgraph Deployment](#2-deploy-subgraph) |
| Backend API | Render | [Render Deployment](#3-deploy-backend-api) |
| Frontend | Vercel | [Vercel Deployment](#4-deploy-frontend) |

## Prerequisites

### General Requirements
- Node.js >= 18
- pnpm >= 8
- Git

### Platform Accounts
- [ ] Polygon Amoy testnet wallet with MATIC tokens ([Get testnet MATIC](https://faucet.polygon.technology/))
- [ ] [The Graph Studio](https://thegraph.com/studio/) account
- [ ] [Render](https://render.com/) account
- [ ] [Vercel](https://vercel.com/) account

### API Keys & Credentials
- [ ] PolygonScan API key ([Get it here](https://polygonscan.com/apis))
- [ ] Private key for deployment wallet
- [ ] The Graph deploy key
- [ ] PostgreSQL database (Render provides this)

---

## 1. Deploy Smart Contracts

Deploy to Polygon Amoy testnet using Hardhat.

### Step 1.1: Configure Environment Variables

Create a `.env` file in the project root:

```bash
# Copy example env file
cp .env.example .env
```

Update the following variables:
```env
# Polygon Amoy RPC
POLYGON_AMOY_RPC_URL=https://rpc-amoy.polygon.technology/

# Your deployment wallet private key (KEEP THIS SECRET!)
PRIVATE_KEY=your_private_key_here

# PolygonScan API key for contract verification
POLYGONSCAN_API_KEY=your_polygonscan_api_key_here
```

### Step 1.2: Get Testnet MATIC

1. Visit [Polygon Faucet](https://faucet.polygon.technology/)
2. Select "Amoy Testnet"
3. Enter your wallet address
4. Receive testnet MATIC

Verify balance:
```bash
# From project root
cd packages/contracts
npx hardhat run scripts/check-balance.ts --network polygonAmoy
```

### Step 1.3: Install Dependencies

```bash
# From project root
pnpm install
```

### Step 1.4: Compile Contracts

```bash
cd packages/contracts
pnpm build
```

### Step 1.5: Deploy Contracts

```bash
# Deploy to Polygon Amoy
npx hardhat run scripts/deploy.ts --network polygonAmoy
```

Expected output:
```
Deploying contracts with account: 0x...
Account balance: 1.0 MATIC
Network: polygon-amoy (chainId: 80002)
---
Deploying PULSE Token...
PULSE Token deployed to: 0x1234...
Deploying PULSEG Token...
PULSEG Token deployed to: 0x5678...
---
Deployment saved to: deployments/polygon-amoy-80002.json
```

**Save these contract addresses!** You'll need them for the subgraph and frontend.

### Step 1.6: Verify Contracts

```bash
# Verify PULSE Token
npx hardhat verify --network polygonAmoy <PULSE_TOKEN_ADDRESS> <YOUR_WALLET_ADDRESS>

# Verify PULSEG Token
npx hardhat verify --network polygonAmoy <PULSEG_TOKEN_ADDRESS> <YOUR_WALLET_ADDRESS>
```

View verified contracts at: https://amoy.polygonscan.com/

---

## 2. Deploy Subgraph

Deploy to The Graph Studio.

### Step 2.1: Install Graph CLI

```bash
npm install -g @graphprotocol/graph-cli
```

### Step 2.2: Copy Contract ABIs

```bash
cd packages/subgraph

# Copy ABIs from compiled contracts
mkdir -p abis
cp ../contracts/artifacts/contracts/PULSEToken.sol/PULSEToken.json abis/
cp ../contracts/artifacts/contracts/PULSEGToken.sol/PULSEGToken.json abis/
```

### Step 2.3: Update Subgraph Configuration

Edit `packages/subgraph/subgraph.yaml`:

1. Replace contract addresses:
```yaml
# Find this section for each contract
source:
  address: "0x1234..." # Your deployed PULSE token address
  startBlock: 12345678 # Block number where contract was deployed
```

2. Get start block from deployment output or PolygonScan

### Step 2.4: Create Subgraph in Studio

1. Go to [The Graph Studio](https://thegraph.com/studio/)
2. Click "Create a Subgraph"
3. Name it: `polypulse-market`
4. Select network: `Polygon Amoy`
5. Copy your deploy key

### Step 2.5: Authenticate

```bash
cd packages/subgraph
graph auth --studio <YOUR_DEPLOY_KEY>
```

### Step 2.6: Generate Types & Build

```bash
pnpm codegen
pnpm build
```

### Step 2.7: Deploy

```bash
pnpm deploy
```

Or manually:
```bash
graph deploy --studio polypulse-market
```

### Step 2.8: Publish Subgraph

1. Go to your subgraph in The Graph Studio
2. Click "Publish"
3. Wait for syncing to complete

Your subgraph will be available at:
```
https://api.studio.thegraph.com/query/<YOUR_ID>/polypulse-market/version/latest
```

---

## 3. Deploy Backend API

Deploy to Render.

### Step 3.1: Create Render Account

1. Sign up at [render.com](https://render.com/)
2. Connect your GitHub account

### Step 3.2: Push Code to GitHub

```bash
# From project root
git add .
git commit -m "Add deployment configurations"
git push origin main
```

### Step 3.3: Create New Web Service

1. Go to Render Dashboard
2. Click "New +" → "Web Service"
3. Connect your repository: `your-username/polypuls3-market`
4. Configure service:

**Settings:**
```
Name: polypulse-api
Region: Oregon (US West)
Branch: main
Root Directory: services/api
Runtime: Node
Build Command: cd ../.. && pnpm install && pnpm build --filter=@polypulse/api
Start Command: node dist/index.js
Plan: Starter (Free)
```

### Step 3.4: Add Environment Variables

In Render dashboard, add these environment variables:

```
NODE_ENV=production
API_PORT=10000
DATABASE_URL=(Auto-filled by Render database)
RPC_URL=https://rpc-amoy.polygon.technology/
CHAIN_ID=80002
JWT_SECRET=(Generate a random string)
```

### Step 3.5: Create PostgreSQL Database

1. In Render, click "New +" → "PostgreSQL"
2. Name: `polypulse-db`
3. Plan: Starter (Free)
4. Click "Create Database"
5. Link it to your web service

### Step 3.6: Deploy

1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)
3. Your API will be available at: `https://polypulse-api.onrender.com`

### Step 3.7: Test API

```bash
curl https://polypulse-api.onrender.com/health
# Expected: {"status":"ok","timestamp":"..."}
```

---

## 4. Deploy Frontend

Deploy to Vercel.

### Step 4.1: Create Vercel Account

1. Sign up at [vercel.com](https://vercel.com/)
2. Connect your GitHub account

### Step 4.2: Import Project

1. Go to Vercel Dashboard
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Vercel will auto-detect it's a monorepo

### Step 4.3: Configure Project

**Framework Preset:** Next.js

**Root Directory:** `apps/frontend`

**Build & Development Settings:**
```
Build Command: cd ../.. && pnpm build --filter=@polypulse/frontend
Output Directory: .next
Install Command: cd ../.. && pnpm install
Development Command: cd ../.. && pnpm dev --filter=@polypulse/frontend
```

### Step 4.4: Environment Variables

Add these in Vercel project settings:

```
NEXT_PUBLIC_API_URL=https://polypulse-api.onrender.com
NEXT_PUBLIC_CHAIN_ID=80002
NEXT_PUBLIC_RPC_URL=https://rpc-amoy.polygon.technology/
NEXT_PUBLIC_PULSE_TOKEN_ADDRESS=<YOUR_PULSE_TOKEN_ADDRESS>
NEXT_PUBLIC_PULSEG_TOKEN_ADDRESS=<YOUR_PULSEG_TOKEN_ADDRESS>
NEXT_PUBLIC_SUBGRAPH_URL=<YOUR_SUBGRAPH_URL>
```

### Step 4.5: Deploy

1. Click "Deploy"
2. Wait for build (3-5 minutes)
3. Your frontend will be available at: `https://polypulse-market.vercel.app`

### Step 4.6: Configure Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

---

## 5. Post-Deployment Tasks

### Update Contract Addresses

After all deployments, create a central config file:

**`packages/shared/src/config.ts`:**
```typescript
export const config = {
  contracts: {
    pulseToken: '0x...', // From deployment
    pulsegToken: '0x...', // From deployment
  },
  api: {
    url: 'https://polypulse-api.onrender.com',
  },
  subgraph: {
    url: 'https://api.studio.thegraph.com/query/.../polypulse-market/...',
  },
  chain: {
    id: 80002,
    name: 'Polygon Amoy',
    rpcUrl: 'https://rpc-amoy.polygon.technology/',
  },
};
```

### Test End-to-End

1. **Frontend loads:** Visit your Vercel URL
2. **Connect wallet:** Test wallet connection
3. **API responds:** Check browser Network tab
4. **Subgraph queries:** Test a GraphQL query
5. **Contract interaction:** Try a test transaction

---

## 6. Monitoring & Maintenance

### Monitor Deployments

- **Frontend:** [Vercel Dashboard](https://vercel.com/dashboard)
- **API:** [Render Dashboard](https://dashboard.render.com/)
- **Subgraph:** [The Graph Studio](https://thegraph.com/studio/)
- **Contracts:** [PolygonScan](https://amoy.polygonscan.com/)

### Set Up Alerts

1. **Render:** Enable email notifications for deploy failures
2. **Vercel:** Configure deployment notifications
3. **The Graph:** Monitor subgraph sync status

### Update Deployments

**Contracts:**
```bash
cd packages/contracts
npx hardhat run scripts/deploy.ts --network polygonAmoy
# Update addresses in frontend and subgraph
```

**Subgraph:**
```bash
cd packages/subgraph
pnpm codegen && pnpm build && pnpm deploy
```

**API (auto-deploys on git push):**
```bash
git push origin main
```

**Frontend (auto-deploys on git push):**
```bash
git push origin main
```

---

## Troubleshooting

### Contract Deployment Issues

**Error: Insufficient funds**
- Get more testnet MATIC from the faucet

**Error: Nonce too high**
```bash
# Reset account in MetaMask: Settings → Advanced → Reset Account
```

**Verification fails**
- Check API key is correct
- Wait a few minutes after deployment
- Use `--constructor-args` if contract has constructor parameters

### Subgraph Issues

**Build fails**
- Run `pnpm codegen` to regenerate types
- Check ABI files are in `abis/` folder

**Not syncing**
- Verify contract addresses in `subgraph.yaml`
- Check start block is correct
- View logs in The Graph Studio

### API Issues

**Build fails on Render**
- Check build command is correct
- Verify all dependencies are in `package.json`
- Check Render logs for specific errors

**Database connection fails**
- Verify DATABASE_URL is set
- Check database is running

### Frontend Issues

**Build fails on Vercel**
- Check build command includes monorepo context
- Verify all environment variables are set
- Check Vercel build logs

**API calls fail**
- Verify NEXT_PUBLIC_API_URL is correct
- Check CORS settings on API
- Check API is deployed and running

---

## Security Checklist

Before going to production (mainnet):

- [ ] Audit all smart contracts
- [ ] Use a hardware wallet for deployments
- [ ] Never commit private keys to Git
- [ ] Enable rate limiting on API
- [ ] Set up monitoring and alerts
- [ ] Configure proper CORS policies
- [ ] Use environment variables for all secrets
- [ ] Enable HTTPS everywhere
- [ ] Set up proper database backups
- [ ] Review and test all contracts thoroughly

---

## Support

If you encounter issues:

1. Check deployment logs in respective platforms
2. Review this documentation
3. Check platform-specific documentation:
   - [Hardhat Docs](https://hardhat.org/docs)
   - [The Graph Docs](https://thegraph.com/docs/)
   - [Render Docs](https://render.com/docs)
   - [Vercel Docs](https://vercel.com/docs)

---

## Next Steps

After successful deployment:

1. Configure initial platform parameters
2. Set up admin accounts
3. Create test markets
4. Invite beta testers
5. Monitor usage and performance
6. Iterate based on feedback

Good luck with your deployment! 🚀
