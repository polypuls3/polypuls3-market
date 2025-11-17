import { ethers } from 'hardhat';
import * as fs from 'fs';
import * as path from 'path';

async function main() {
  const [deployer] = await ethers.getSigners();
  const network = await ethers.provider.getNetwork();

  console.log('Deploying contracts with account:', deployer.address);
  console.log('Account balance:', ethers.formatEther(await ethers.provider.getBalance(deployer.address)));
  console.log('Network:', network.name, '(chainId:', network.chainId, ')');
  console.log('---');

  // Deploy PULSE Token
  console.log('Deploying PULSE Token...');
  const PULSEToken = await ethers.getContractFactory('PULSEToken');
  const pulseToken = await PULSEToken.deploy(deployer.address);
  await pulseToken.waitForDeployment();
  const pulseAddress = await pulseToken.getAddress();
  console.log('PULSE Token deployed to:', pulseAddress);

  // Deploy PULSEG Token
  console.log('\nDeploying PULSEG Token...');
  const PULSEGToken = await ethers.getContractFactory('PULSEGToken');
  const pulsegToken = await PULSEGToken.deploy(deployer.address);
  await pulsegToken.waitForDeployment();
  const pulsegAddress = await pulsegToken.getAddress();
  console.log('PULSEG Token deployed to:', pulsegAddress);

  // Save deployment addresses
  const deployment = {
    network: network.name,
    chainId: Number(network.chainId),
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      PULSEToken: pulseAddress,
      PULSEGToken: pulsegAddress,
    },
  };

  const deploymentDir = path.join(__dirname, '../deployments');
  if (!fs.existsSync(deploymentDir)) {
    fs.mkdirSync(deploymentDir, { recursive: true });
  }

  const filename = `${network.name}-${network.chainId}.json`;
  const filepath = path.join(deploymentDir, filename);
  fs.writeFileSync(filepath, JSON.stringify(deployment, null, 2));

  console.log('\n---');
  console.log('Deployment saved to:', filepath);
  console.log('\nDeployment Summary:');
  console.log('PULSE Token:', pulseAddress);
  console.log('PULSEG Token:', pulsegAddress);
  console.log('\n---');
  console.log('Next steps:');
  console.log('1. Verify contracts on block explorer:');
  console.log(`   npx hardhat verify --network ${network.name} ${pulseAddress} ${deployer.address}`);
  console.log(`   npx hardhat verify --network ${network.name} ${pulsegAddress} ${deployer.address}`);
  console.log('2. Update frontend with contract addresses');
  console.log('3. Update subgraph with contract addresses');
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
