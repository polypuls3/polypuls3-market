import {
  Transfer,
  DelegateChanged,
  DelegateVotesChanged,
} from '../generated/PULSEGToken/PULSEGToken';
import { User, Token } from '../generated/schema';
import { Address, BigInt } from '@graphprotocol/graph-ts';

const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

export function handlePULSEGTransfer(event: Transfer): void {
  // Initialize token entity if not exists
  let token = Token.load('PULSEG');
  if (token == null) {
    token = new Token('PULSEG');
    token.name = 'Polypulse Governance';
    token.symbol = 'PULSEG';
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

export function handleDelegateChanged(event: DelegateChanged): void {
  let delegator = getOrCreateUser(event.params.delegator);
  delegator.updatedAt = event.block.timestamp;
  delegator.save();
}

export function handleDelegateVotesChanged(event: DelegateVotesChanged): void {
  let delegate = getOrCreateUser(event.params.delegate);
  delegate.updatedAt = event.block.timestamp;
  delegate.save();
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
