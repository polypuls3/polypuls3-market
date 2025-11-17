# Polypulse Market Architecture

This document describes the technical architecture of Polypulse Market.

## System Overview

Polypulse Market is a decentralized prediction market platform that combines blockchain technology with a verified reviewer system. The architecture follows a microservices pattern with event-driven communication.

## Core Components

### 1. Frontend Layer

#### Web Application (`apps/frontend`)
- **Technology**: Next.js 14, React 18, TailwindCSS
- **Features**:
  - Market browsing and creation
  - Outcome token trading
  - Reviewer dashboard
  - Wallet integration (Wagmi/Viem)
  - Real-time updates via WebSocket

#### Admin Dashboard (`apps/admin-dashboard`)
- **Technology**: Next.js 14, React 18
- **Features**:
  - Reviewer verification approval
  - Market moderation
  - Dispute resolution
  - Platform analytics
  - System monitoring

### 2. Backend Services

#### API Gateway (`services/api`)
- **Technology**: Express, Prisma, PostgreSQL
- **Responsibilities**:
  - Request routing and authentication
  - Rate limiting
  - API versioning
  - Response caching (Redis)
- **Endpoints**:
  - `/markets` - Market CRUD operations
  - `/users` - User profiles and authentication
  - `/orders` - Order placement and management
  - `/positions` - Position tracking
  - `/governance` - Proposal and voting

#### Verification Service (`services/verification`)
- **Technology**: Node.js, Express
- **Responsibilities**:
  - KYC verification integration
  - Credential validation
  - Reviewer onboarding
  - Document verification
- **Integration Points**:
  - External KYC providers
  - Identity verification APIs
  - Credential issuance systems

#### Reputation Service (`services/reputation`)
- **Technology**: Node.js, Express
- **Responsibilities**:
  - Calculate reputation scores
  - Manage reviewer tiers
  - Track prediction accuracy
  - Award/penalty system
- **Algorithms**:
  - Weighted accuracy calculation
  - Tier progression logic
  - Decay function for inactive reviewers

#### Oracle Service (`services/oracle`)
- **Technology**: Node.js, Ethers.js
- **Responsibilities**:
  - Collect reviewer submissions
  - Aggregate outcomes
  - Submit resolutions on-chain
  - Handle disputes
- **Resolution Methods**:
  - Majority consensus
  - Weighted voting (by tier)
  - Multi-signature for high-value markets

#### Indexer Service (`services/indexer`)
- **Technology**: Node.js, Ethers.js
- **Responsibilities**:
  - Listen to blockchain events
  - Process and store events in database
  - Trigger downstream actions
  - Maintain event cache
- **Indexed Events**:
  - MarketCreated
  - OrderPlaced, OrderFilled
  - MarketResolved
  - TokensStaked, TokensUnstaked

#### Notification Service (`services/notifications`)
- **Technology**: Node.js, Nodemailer
- **Responsibilities**:
  - Email notifications
  - Push notifications (future)
  - Event-driven triggers
  - Template management
- **Notification Types**:
  - Market closing reminders
  - Resolution announcements
  - Verification status updates
  - Governance proposals

### 3. Blockchain Layer

#### Smart Contracts (`packages/contracts`)

##### Token Contracts
```solidity
// PULSE Token - Utility token
contract PULSEToken is ERC20, Ownable {
  // Minting, burning, transfers
  // Staking integration
}

// PULSEG Token - Governance token
contract PULSEGToken is ERC20Votes, Ownable {
  // Voting power delegation
  // Snapshot mechanism
}
```

##### Market Contracts
```solidity
// Market Factory
contract MarketFactory {
  function createMarket(
    string title,
    string description,
    uint256 endTime,
    ReviewerTier minTier
  ) returns (address market);
}

// Individual Market
contract Market {
  // Outcome token creation
  // Order book management
  // AMM liquidity pools
  // Resolution mechanism
}

// Outcome Tokens
contract OutcomeToken is ERC20 {
  // Minting (buying shares)
  // Burning (selling shares)
  // Redemption after resolution
}
```

##### Staking & Reputation
```solidity
contract ReviewerStaking {
  // Stake PULSE tokens
  // Lock periods
  // Unstaking with cooldown
  // Slashing for bad behavior
}

contract ReputationManager {
  // On-chain reputation scores
  // Tier management
  // Access control for markets
}
```

##### Governance
```solidity
contract Governor is GovernorVotes, GovernorTimelockControl {
  // Proposal creation
  // Voting mechanism
  // Execution queue
}
```

#### The Graph Subgraph (`packages/subgraph`)
- **Purpose**: Index blockchain data for efficient querying
- **Entities**:
  - Market, OutcomeToken, Order, Position
  - User, ReviewerProfile, ReputationEvent
  - Proposal, Vote
- **Queries**:
  - Active markets
  - User positions
  - Historical trades
  - Governance history

### 4. Shared Packages

#### Types Package (`packages/types`)
- TypeScript interfaces and types
- Shared across all packages
- Single source of truth

#### Shared Package (`packages/shared`)
- Common utilities
- Formatting functions
- Validation helpers
- Constants

#### SDK Package (`packages/sdk`)
- **Purpose**: Easy integration for developers
- **Features**:
  - Market interaction
  - Trading functions
  - Wallet integration
  - Event subscriptions

## Data Flow

### Market Creation Flow
```
User (Frontend)
  → API Gateway
  → Blockchain (MarketFactory.createMarket)
  → Event: MarketCreated
  → Indexer Service (captures event)
  → Database (stores market data)
  → The Graph (indexes market)
  → Frontend (displays new market)
```

### Order Placement Flow
```
User (Frontend)
  → API Gateway (validates order)
  → Blockchain (Market.placeOrder)
  → Event: OrderPlaced
  → Indexer Service
  → Database (updates order book)
  → Matching Engine (attempts fill)
  → Event: OrderFilled (if matched)
  → Frontend (updates positions)
```

### Market Resolution Flow
```
Market End Time Reached
  → Reviewers Submit Outcomes
  → Oracle Service (aggregates submissions)
  → Multi-sig Approval (for high-value markets)
  → Blockchain (Market.resolve)
  → Event: MarketResolved
  → Indexer Service
  → Reputation Service (updates scores)
  → Notification Service (alerts users)
  → Users Claim Winnings
```

## Security Architecture

### Authentication & Authorization
- **JWT Tokens**: API authentication
- **Wallet Signatures**: Blockchain identity
- **Role-Based Access Control**: Admin, Moderator, Reviewer, User
- **Rate Limiting**: Prevent API abuse

### Smart Contract Security
- **Audits**: Required before mainnet
- **Upgradability**: Proxy pattern for critical contracts
- **Emergency Pause**: Circuit breaker mechanism
- **Multi-sig**: For high-value operations

### Data Security
- **Encryption**: Sensitive data at rest and in transit
- **GDPR Compliance**: Data privacy controls
- **Input Validation**: Zod schemas on all endpoints
- **SQL Injection Prevention**: Prisma ORM

## Scalability

### Horizontal Scaling
- **Services**: Stateless design allows multiple instances
- **Load Balancer**: Distribute traffic across service instances
- **Database**: Read replicas for read-heavy operations

### Caching Strategy
- **Redis**: API response caching
- **CDN**: Static asset delivery
- **The Graph**: Cached blockchain queries

### Database Optimization
- **Indexing**: Optimized database indices
- **Partitioning**: Large tables partitioned by date
- **Connection Pooling**: Efficient database connections

## Monitoring & Observability

### Logging
- **Winston**: Structured logging
- **Log Levels**: DEBUG, INFO, WARN, ERROR
- **Centralized Logging**: Aggregate logs from all services

### Metrics
- **API Performance**: Response times, error rates
- **Blockchain**: Gas usage, transaction success rate
- **Business Metrics**: Active markets, trading volume

### Alerting
- **Service Health**: Uptime monitoring
- **Error Rates**: Anomaly detection
- **Resource Usage**: CPU, memory, disk alerts

## Deployment Architecture

### Development
- **Local**: Docker Compose for all services
- **Blockchain**: Hardhat local node
- **Database**: PostgreSQL container

### Staging
- **Infrastructure**: Kubernetes cluster
- **Blockchain**: Sepolia testnet
- **Database**: Managed PostgreSQL

### Production
- **Infrastructure**: Kubernetes cluster with auto-scaling
- **Blockchain**: Ethereum mainnet
- **Database**: Managed PostgreSQL with read replicas
- **CDN**: CloudFlare
- **Monitoring**: DataDog/Grafana

## Technology Decisions

### Why pnpm Workspaces?
- Efficient disk space usage
- Fast dependency installation
- Strict dependency management
- Great monorepo support

### Why Next.js?
- Server-side rendering for SEO
- API routes for backend functionality
- Excellent developer experience
- Strong ecosystem

### Why The Graph?
- Efficient blockchain data indexing
- GraphQL query interface
- Decentralized infrastructure
- Industry standard

### Why Hardhat?
- Comprehensive testing framework
- TypeScript support
- Plugin ecosystem
- Local blockchain for development

## Future Enhancements

1. **Cross-chain Support**: Deploy on Polygon, Arbitrum, etc.
2. **Mobile Apps**: React Native applications
3. **Advanced AMM**: Customizable bonding curves
4. **AI Oracle**: ML-based outcome prediction
5. **Social Features**: Comments, discussion forums
6. **Advanced Analytics**: Market insights, trader profiles

## Conclusion

This architecture provides a solid foundation for a scalable, secure, and user-friendly prediction market platform focused on verified reviewers and testers.
