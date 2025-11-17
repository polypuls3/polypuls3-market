import { Transfer } from '../generated/PULSEToken/PULSEToken';
import { User, Token } from '../generated/schema';
import { Address, BigInt } from '@graphprotocol/graph-ts';

const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

export function handlePULSETransfer(event: Transfer): void {
  // Initialize token entity if not exists
  let token = Token.load('PULSE');
  if (token == null) {
    token = new Token('PULSE');
    token.name = 'Polypulse';
    token.symbol = 'PULSE';
    token.decimals = 18;
    token.totalSupply = BigInt.fromI32(0);
    token.save();
  }

  // Handle sender (except for minting)
  if (event.params.from.toHexString() != ZERO_ADDRESS) {
    let sender = getOrCreateUser(event.params.from);
    sender.save();
  }

  // Handle receiver (except for burning)
  if (event.params.to.toHexString() != ZERO_ADDRESS) {
    let receiver = getOrCreateUser(event.params.to);
    receiver.save();
  }
}

function getOrCreateUser(address: Address): User {
  let user = User.load(address.toHexString());
  if (user == null) {
    user = new User(address.toHexString());
    user.address = address;
    user.verificationStatus = 'PENDING';
    user.reputationScore = BigInt.fromI32(0);
    user.stakedAmount = BigInt.fromI32(0);
    user.tier = 'BRONZE';
    user.createdAt = BigInt.fromI32(0);
    user.updatedAt = BigInt.fromI32(0);
  }
  return user;
}
