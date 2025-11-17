# @polypulse/subgraph

The Graph subgraph for Polypulse Market on Polygon Amoy testnet.

## Prerequisites

1. Install Graph CLI globally:
```bash
npm install -g @graphprotocol/graph-cli
```

2. Create a Subgraph Studio account at https://thegraph.com/studio/

3. Deploy contracts first and get their addresses

## Setup

1. **Update contract addresses** in `subgraph.yaml`:
   - Replace `0x0000000000000000000000000000000000000000` with deployed contract addresses
   - Update `startBlock` with the deployment block numbers

2. **Copy ABIs** from contracts package:
```bash
# After deploying contracts, copy the ABIs
cp ../contracts/artifacts/contracts/PULSEToken.sol/PULSEToken.json abis/
cp ../contracts/artifacts/contracts/PULSEGToken.sol/PULSEGToken.json abis/
```

## Development

Generate types from GraphQL schema:
```bash
pnpm codegen
```

Build the subgraph:
```bash
pnpm build
```

## Deployment to Subgraph Studio

1. **Authenticate** with your deploy key:
```bash
graph auth --studio <YOUR_DEPLOY_KEY>
```

2. **Deploy** to Subgraph Studio:
```bash
pnpm deploy
```

Or manually:
```bash
graph deploy --studio polypulse-market
```

## Deployment to Hosted Service (Alternative)

If you prefer the hosted service:

1. Authenticate:
```bash
graph auth --product hosted-service <YOUR_ACCESS_TOKEN>
```

2. Deploy:
```bash
graph deploy --product hosted-service <GITHUB_USERNAME>/polypulse-market
```

## Local Development

To test locally with Graph Node:

1. Start local Graph Node (requires Docker):
```bash
# From project root
docker-compose up graph-node
```

2. Create local subgraph:
```bash
pnpm create:local
```

3. Deploy locally:
```bash
pnpm deploy:local
```

4. Query at: http://localhost:8000/subgraphs/name/polypulse-market

## Updating the Subgraph

After making changes:

1. Update version in `subgraph.yaml`
2. Run codegen: `pnpm codegen`
3. Build: `pnpm build`
4. Deploy: `pnpm deploy`

## Querying the Subgraph

Example queries:

### Get all markets
```graphql
{
  markets(first: 10, orderBy: createdAt, orderDirection: desc) {
    id
    title
    status
    totalLiquidity
    creator {
      address
    }
  }
}
```

### Get user positions
```graphql
{
  user(id: "0x...") {
    address
    reputationScore
    tier
    positions {
      market {
        title
      }
      shares
      unrealizedPnL
    }
  }
}
```

### Get active proposals
```graphql
{
  proposals(where: { status: ACTIVE }) {
    id
    title
    votesFor
    votesAgainst
    endBlock
  }
}
```

## Network Configuration

Current configuration is for **Polygon Amoy Testnet**:
- Network: `polygon-amoy`
- Chain ID: 80002
- RPC: https://rpc-amoy.polygon.technology/

To change networks, update the `network` field in `subgraph.yaml`.

## Troubleshooting

### Build fails with "Unknown type" error
- Run `pnpm codegen` to regenerate types
- Ensure ABIs are copied to the `abis/` folder

### Deployment fails with authentication error
- Check your deploy key: `graph auth --studio <YOUR_DEPLOY_KEY>`

### Subgraph not syncing
- Verify contract addresses and start blocks in `subgraph.yaml`
- Check that the network RPC is accessible
- View logs in Subgraph Studio dashboard

## Resources

- [The Graph Documentation](https://thegraph.com/docs/)
- [AssemblyScript API](https://thegraph.com/docs/en/developer/assemblyscript-api/)
- [Subgraph Studio](https://thegraph.com/studio/)
