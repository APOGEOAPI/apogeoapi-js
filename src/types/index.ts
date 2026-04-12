/**
 * Type definitions for Geo API SDK
 */

// ==================== Common Types ====================

export type Tier = 'free' | 'starter' | 'professional' | 'enterprise';
export type UserRole = 'user' | 'admin';
export type WebhookEvent =
  | 'usage.quota_warning'
  | 'usage.quota_exceeded'
  | 'subscription.created'
  | 'subscription.updated'
  | 'subscription.canceled';

// ==================== User & Auth ====================

export interface User {
  id: string;
  email: string;
  username: string;
  role: UserRole;
  tier: Tier;
  monthlyQuota: number;
  requestsThisMonth: number;
  lastQuotaReset: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface RegisterDto {
  email: string;
  password: string;
  username: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    username: string;
    role: UserRole;
    tier: Tier;
  };
  access_token: string;
  refresh_token: string;
}

export interface RefreshTokenDto {
  refresh_token: string;
}

// ==================== API Keys ====================

export interface ApiKey {
  id: string;
  key: string;
  name: string;
  isActive: boolean;
  lastUsedAt: Date | null;
  expiresAt: Date | null;
  createdAt: Date;
}

export interface CreateApiKeyDto {
  name: string;
  expiresAt?: Date;
}

export interface UpdateApiKeyDto {
  name?: string;
  isActive?: boolean;
}

// ==================== Geography ====================

export interface Country {
  id: number;
  name: string;
  iso2: string;
  iso3: string;
  capital: string;
  region: string;
  subregion: string;
  currency: string;
  phoneCode: string;
  latitude: number;
  longitude: number;
  emoji: string;
}

export interface State {
  id: number;
  name: string;
  stateCode: string;
  latitude: number;
  longitude: number;
  countryId: number;
  country?: Country;
}

export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  stateId: number;
  countryId: number;
  state?: State;
  country?: Country;
}

export interface GeoSearchParams {
  query: string;
  limit?: number;
  offset?: number;
  type?: 'country' | 'state' | 'city';
}

// ==================== Account ====================

export interface AccountDashboard {
  user: {
    id: string;
    email: string;
    username: string;
    tier: Tier;
    createdAt: Date;
  };
  subscription: {
    tier: Tier;
    status: string;
    currentPeriodEnd: Date | null;
    cancelAtPeriodEnd: boolean;
  };
  usage: {
    requestsThisMonth: number;
    monthlyQuota: number;
    remaining: number;
    usagePercentage: number;
    lastQuotaReset: Date;
  };
  limits: {
    quota: number;
    rateLimit: number;
    maxApiKeys: number;
    overageAllowed: boolean;
    price: number;
  };
  apiKeys: {
    active: number;
    max: number;
  };
}

export interface UpdateProfileDto {
  username?: string;
  email?: string;
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
}

// ==================== Billing ====================

export interface BillingPortalResponse {
  url: string;
}

export interface CheckoutSessionResponse {
  sessionId: string;
  url: string;
}

export interface Invoice {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created: Date;
  invoice_pdf: string;
}

// ==================== Webhooks ====================

export interface Webhook {
  id: string;
  url: string;
  events: WebhookEvent[];
  secret: string;
  isActive: boolean;
  createdAt: Date;
}

export interface CreateWebhookDto {
  url: string;
  events: WebhookEvent[];
}

export interface UpdateWebhookDto {
  url?: string;
  events?: WebhookEvent[];
  isActive?: boolean;
}

export interface WebhookLog {
  id: string;
  webhookId: string;
  event: WebhookEvent;
  payload: any;
  statusCode: number;
  success: boolean;
  createdAt: Date;
}

// ==================== Analytics ====================

export interface UsageStats {
  date: Date;
  requests: number;
}

export interface UsageQuery {
  startDate?: Date;
  endDate?: Date;
  groupBy?: 'day' | 'month';
}

// ==================== SDK Configuration ====================

export interface SDKConfig {
  /**
   * API Key for authentication (preferred)
   */
  apiKey?: string;

  /**
   * JWT token for authentication (alternative)
   */
  token?: string;

  /**
   * Base URL of the API
   * @default "https://api.apogeoapi.com/v1"
   */
  baseURL?: string;

  /**
   * Request timeout in milliseconds
   * @default 30000
   */
  timeout?: number;

  /**
   * Number of retry attempts on failure
   * @default 3
   */
  retries?: number;

  /**
   * Enable debug logging
   * @default false
   */
  debug?: boolean;
}

// ==================== Error Types ====================

export interface APIError {
  statusCode: number;
  message: string;
  error?: string;
  timestamp: string;
  path: string;
}

export class ApogeoAPIError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public response?: APIError
  ) {
    super(message);
    this.name = 'ApogeoAPIError';
  }
}

// ==================== Response Types ====================

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface SuccessResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
}
