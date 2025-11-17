/**
 * Core types for Polypulse Market
 */

// ============================================================================
// User & Identity Types
// ============================================================================

export enum UserRole {
  REVIEWER = 'REVIEWER',
  TESTER = 'TESTER',
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
  SUSPENDED = 'SUSPENDED',
}

export interface User {
  id: string;
  address: string;
  roles: UserRole[];
  verificationStatus: VerificationStatus;
  reputationScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReviewerProfile {
  userId: string;
  expertise: string[];
  completedReviews: number;
  accuracyRate: number;
  stakedAmount: string; // PULSE tokens staked
  tier: ReviewerTier;
}

export enum ReviewerTier {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
}

// ============================================================================
// Market Types
// ============================================================================

export enum MarketStatus {
  DRAFT = 'DRAFT',
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
  RESOLVED = 'RESOLVED',
  DISPUTED = 'DISPUTED',
  CANCELLED = 'CANCELLED',
}

export enum MarketCategory {
  PRODUCT_FEEDBACK = 'PRODUCT_FEEDBACK',
  SOFTWARE_TESTING = 'SOFTWARE_TESTING',
  UX_REVIEW = 'UX_REVIEW',
  SECURITY_AUDIT = 'SECURITY_AUDIT',
  PERFORMANCE_TESTING = 'PERFORMANCE_TESTING',
  OTHER = 'OTHER',
}

export interface Market {
  id: string;
  title: string;
  description: string;
  category: MarketCategory;
  status: MarketStatus;
  creator: string; // address
  resolutionSource: string;
  outcomeTokens: OutcomeToken[];
  totalLiquidity: string;
  requiredReviewerTier: ReviewerTier;
  minStakeRequired: string;
  startTime: Date;
  endTime: Date;
  resolutionTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface OutcomeToken {
  id: string;
  marketId: string;
  name: string;
  symbol: string;
  totalSupply: string;
  currentPrice: string;
}

// ============================================================================
// Position & Order Types
// ============================================================================

export interface Position {
  id: string;
  userId: string;
  marketId: string;
  outcomeTokenId: string;
  shares: string;
  avgPrice: string;
  realizedPnL: string;
  unrealizedPnL: string;
}

export enum OrderType {
  BUY = 'BUY',
  SELL = 'SELL',
}

export enum OrderStatus {
  PENDING = 'PENDING',
  FILLED = 'FILLED',
  PARTIALLY_FILLED = 'PARTIALLY_FILLED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export interface Order {
  id: string;
  userId: string;
  marketId: string;
  outcomeTokenId: string;
  type: OrderType;
  amount: string;
  price: string;
  filled: string;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// Review & Feedback Types
// ============================================================================

export interface Review {
  id: string;
  marketId: string;
  reviewerId: string;
  content: string;
  rating: number;
  evidence: Evidence[];
  submittedAt: Date;
  verified: boolean;
}

export interface Evidence {
  type: 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'LINK';
  url: string;
  description?: string;
}

// ============================================================================
// Reputation & Scoring Types
// ============================================================================

export interface ReputationEvent {
  id: string;
  userId: string;
  type: ReputationEventType;
  points: number;
  marketId?: string;
  reason: string;
  timestamp: Date;
}

export enum ReputationEventType {
  CORRECT_PREDICTION = 'CORRECT_PREDICTION',
  INCORRECT_PREDICTION = 'INCORRECT_PREDICTION',
  MARKET_CREATION = 'MARKET_CREATION',
  REVIEW_SUBMISSION = 'REVIEW_SUBMISSION',
  STAKING_REWARD = 'STAKING_REWARD',
  PENALTY = 'PENALTY',
}

// ============================================================================
// Token Types
// ============================================================================

export interface TokenBalance {
  userId: string;
  token: 'PULSE' | 'PULSEG';
  balance: string;
  locked: string;
  available: string;
}

export interface StakingPosition {
  id: string;
  userId: string;
  amount: string;
  stakedAt: Date;
  unlockAt?: Date;
  rewards: string;
}

// ============================================================================
// Governance Types
// ============================================================================

export enum ProposalStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  SUCCEEDED = 'SUCCEEDED',
  DEFEATED = 'DEFEATED',
  QUEUED = 'QUEUED',
  EXECUTED = 'EXECUTED',
  CANCELLED = 'CANCELLED',
}

export interface Proposal {
  id: string;
  proposer: string;
  title: string;
  description: string;
  status: ProposalStatus;
  votesFor: string;
  votesAgainst: string;
  votesAbstain: string;
  startBlock: number;
  endBlock: number;
  executionTime?: Date;
  createdAt: Date;
}

export interface Vote {
  id: string;
  proposalId: string;
  voter: string;
  support: boolean;
  weight: string;
  reason?: string;
  timestamp: Date;
}

// ============================================================================
// Oracle & Resolution Types
// ============================================================================

export interface OracleReport {
  id: string;
  marketId: string;
  reporter: string;
  outcome: string;
  evidence: Evidence[];
  timestamp: Date;
  verified: boolean;
}

export interface Dispute {
  id: string;
  marketId: string;
  initiator: string;
  reason: string;
  stake: string;
  status: DisputeStatus;
  createdAt: Date;
  resolvedAt?: Date;
}

export enum DisputeStatus {
  PENDING = 'PENDING',
  UNDER_REVIEW = 'UNDER_REVIEW',
  RESOLVED = 'RESOLVED',
  REJECTED = 'REJECTED',
}

// ============================================================================
// Notification Types
// ============================================================================

export enum NotificationType {
  MARKET_CREATED = 'MARKET_CREATED',
  MARKET_CLOSING_SOON = 'MARKET_CLOSING_SOON',
  MARKET_RESOLVED = 'MARKET_RESOLVED',
  ORDER_FILLED = 'ORDER_FILLED',
  VERIFICATION_APPROVED = 'VERIFICATION_APPROVED',
  VERIFICATION_REJECTED = 'VERIFICATION_REJECTED',
  REPUTATION_UPDATE = 'REPUTATION_UPDATE',
  PROPOSAL_CREATED = 'PROPOSAL_CREATED',
  DISPUTE_FILED = 'DISPUTE_FILED',
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  data?: Record<string, unknown>;
  createdAt: Date;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// ============================================================================
// Pagination Types
// ============================================================================

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
