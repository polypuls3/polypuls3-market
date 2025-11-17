# @polypulse/contracts

Smart contracts for Polypulse Market.

## Contracts Overview

### Core Contracts
- **PULSEToken.sol** - Utility token for platform operations
- **PULSEGToken.sol** - Governance token for platform decisions
- **Market.sol** - Core prediction market functionality
- **OutcomeToken.sol** - ERC-20 tokens representing market outcomes
- **MarketFactory.sol** - Factory for creating new markets

### Staking & Reputation
- **ReviewerStaking.sol** - Staking mechanism for reviewers
- **ReputationManager.sol** - On-chain reputation tracking
- **TierManager.sol** - Reviewer tier management

### Governance
- **Governor.sol** - OpenZeppelin Governor for PULSEG voting
- **Timelock.sol** - Timelock controller for governance actions

### Oracle & Resolution
- **OracleRegistry.sol** - Registry of approved oracles
- **DisputeResolution.sol** - Dispute handling mechanism

## Development

```bash
# Install dependencies
pnpm install

# Compile contracts
pnpm build

# Run tests
pnpm test

# Deploy to local network
pnpm deploy:local

# Deploy to testnet
pnpm deploy:testnet
```

## Security

All contracts should be audited before mainnet deployment.
