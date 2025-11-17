# Polypulse Market 🎯

> A decentralized prediction market platform for verified reviewers and testers, built on Ethereum.

Polypulse Market combines the power of prediction markets with a verified reviewer system to gather high-quality feedback and testing results. Unlike traditional prediction markets, Polypulse focuses on outcomes determined by expert reviewers and testers who stake their reputation and tokens.

## 🌟 Key Features

- **Verified Reviewer System**: KYC and credential verification for reviewers/testers
- **Reputation-Based Tiers**: Four-tier system (Bronze, Silver, Gold, Platinum) based on performance
- **Dual Token Economy**:
  - **PULSE**: Utility token for platform operations, staking, and rewards
  - **PULSEG**: Governance token for protocol decisions
- **Oracle Resolution**: Decentralized outcome determination based on verified feedback
- **Staking Mechanism**: Reviewers stake PULSE tokens to participate
- **Comprehensive Analytics**: Track market performance and reviewer accuracy

## 📦 Monorepo Structure

This project is organized as a monorepo with the following packages:

### Applications (`apps/`)

| Package | Description |
|---------|-------------|
| **frontend** | Next.js web application for users |
| **admin-dashboard** | Internal dashboard for platform management |

### Core Packages (`packages/`)

| Package | Description |
|---------|-------------|
| **contracts** | Solidity smart contracts (Hardhat) |
| **subgraph** | The Graph indexer for on-chain data |
| **types** | Shared TypeScript type definitions |
| **shared** | Common utilities and helpers |
| **sdk** | TypeScript SDK for developers |

### Services (`services/`)

| Package | Description |
|---------|-------------|
| **api** | Main backend API (Express + Prisma) |
| **verification** | Reviewer/tester verification service |
| **reputation** | Reputation scoring and tier management |
| **oracle** | Market resolution oracle service |
| **indexer** | Custom blockchain event indexer |
| **notifications** | Email and push notification service |

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18
- pnpm >= 8
- Docker (for local blockchain and databases)

### Installation

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run all services in development mode
pnpm dev
```

### Development Workflow

```bash
# Build all packages
pnpm build

# Run tests across all packages
pnpm test

# Lint all code
pnpm lint

# Format all code
pnpm format

# Type check all packages
pnpm typecheck
```

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (Next.js)                    │
│                     Admin Dashboard (Next.js)                │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                        API Gateway                           │
│                      (Express + Prisma)                      │
└─┬───────────┬───────────┬───────────┬───────────┬──────────┘
  │           │           │           │           │
  ▼           ▼           ▼           ▼           ▼
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌─────────┐
│Verifi- │ │Reputa- │ │ Oracle │ │Indexer │ │ Notifi- │
│cation  │ │tion    │ │        │ │        │ │ cations │
└────────┘ └────────┘ └────────┘ └────────┘ └─────────┘
     │           │           │           │           │
     └───────────┴───────────┴───────────┴───────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    Ethereum Blockchain                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Market  │  │  PULSE   │  │ PULSEG   │  │Governor  │   │
│  │Contracts │  │  Token   │  │  Token   │  │          │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                      The Graph Subgraph                      │
└─────────────────────────────────────────────────────────────┘
```

## 🎯 Use Cases

### 1. Product Feedback Markets
Companies create markets for product feedback. Verified reviewers test products and provide detailed feedback, betting on specific outcomes (e.g., "Product will receive >4.5 stars").

### 2. Software Testing Markets
Development teams create markets for bug discovery. Testers stake tokens on finding critical bugs, with payouts based on verified bug reports.

### 3. UX Review Markets
Design teams create markets for UX improvements. Expert reviewers predict and validate user experience enhancements.

### 4. Security Audit Markets
Projects create markets for security findings. Auditors stake tokens on vulnerability discovery and severity assessments.

## 🪙 Token Economics

### PULSE Token (Utility)
- **Total Supply**: TBD
- **Use Cases**:
  - Staking for reviewers/testers
  - Trading outcome tokens
  - Platform fees
  - Rewards for accurate predictions

### PULSEG Token (Governance)
- **Total Supply**: TBD
- **Use Cases**:
  - Protocol parameter voting
  - Treasury management
  - Platform upgrades
  - Dispute resolution

## 🔐 Reviewer Tiers

| Tier | Min Reviews | Min Accuracy | Min Stake (PULSE) | Benefits |
|------|-------------|--------------|-------------------|----------|
| **Bronze** | 0 | 0% | 0 | Basic access |
| **Silver** | 10 | 70% | 100 | Higher reputation weight |
| **Gold** | 50 | 80% | 500 | Priority markets, lower fees |
| **Platinum** | 200 | 90% | 2,000 | Exclusive markets, oracle privileges |

## 📚 Package Documentation

- [Frontend App](./apps/frontend/README.md)
- [Admin Dashboard](./apps/admin-dashboard/README.md)
- [Smart Contracts](./packages/contracts/README.md)
- [Subgraph](./packages/subgraph/README.md)
- [SDK](./packages/sdk/README.md)
- [API Service](./services/api/README.md)

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TailwindCSS, Wagmi, Viem
- **Backend**: Node.js, Express, Prisma, PostgreSQL
- **Smart Contracts**: Solidity, Hardhat, OpenZeppelin
- **Indexing**: The Graph, Custom Indexer
- **Package Management**: pnpm Workspaces, Turborepo
- **Testing**: Jest, Hardhat Test
- **CI/CD**: GitHub Actions

## 🔒 Security Considerations

1. **Smart Contract Audits**: All contracts must be audited before mainnet deployment
2. **Reviewer Verification**: Multi-step KYC process with credential validation
3. **Oracle Security**: Multi-signature oracle resolution for high-value markets
4. **Rate Limiting**: API rate limits to prevent abuse
5. **Data Privacy**: GDPR-compliant data handling

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines (coming soon).

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `pnpm test`
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](./LICENSE) file for details

## 🗺️ Roadmap

### Phase 1: Foundation (Q2 2024)
- [ ] Core smart contracts development
- [ ] Frontend MVP
- [ ] Basic verification system
- [ ] Testnet deployment

### Phase 2: Enhancement (Q3 2024)
- [ ] Advanced reputation system
- [ ] Mobile app
- [ ] Enhanced oracle mechanism
- [ ] Security audit

### Phase 3: Mainnet (Q4 2024)
- [ ] Mainnet deployment
- [ ] Token generation event
- [ ] Platform launch
- [ ] Community governance activation

### Phase 4: Scale (2025)
- [ ] Cross-chain expansion
- [ ] API marketplace
- [ ] Advanced analytics
- [ ] Mobile apps

## 📞 Contact & Community

- **Website**: Coming soon
- **Twitter**: Coming soon
- **Discord**: Coming soon
- **Documentation**: Coming soon

## ⚠️ Disclaimer

This is an experimental project. Always do your own research and never invest more than you can afford to lose.

---

Built with ❤️ by the Polypulse Team
