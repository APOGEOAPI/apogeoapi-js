/**
 * apogeoapi - Official TypeScript SDK for ApogeoAPI
 *
 * Professional geographic data API with comprehensive country, state, and city information.
 *
 * @example
 * ```typescript
 * import { GeoAPI } from 'apogeoapi';
 *
 * // Initialize with API key
 * const client = new GeoAPI({
 *   apiKey: 'apoapogeoapi_live_xxxxx',
 *   baseURL: 'https://api.apogeoapi.com/v1'
 * });
 *
 * // Use the API
 * const countries = await client.geo.getCountries();
 * const usage = await client.account.getDashboard();
 * ```
 *
 * @packageDocumentation
 */

import { HttpClient } from './utils/http-client';
import { AuthClient } from './clients/auth.client';
import { GeoClient } from './clients/geo.client';
import { AccountClient } from './clients/account.client';
import { ApiKeysClient } from './clients/api-keys.client';
import { BillingClient } from './clients/billing.client';
import { WebhooksClient } from './clients/webhooks.client';
import { SDKConfig } from './types';

/**
 * Main SDK class
 *
 * Provides access to all API modules:
 * - `auth` - Authentication (login, register, refresh token)
 * - `geo` - Geography data (countries, states, cities)
 * - `account` - User account management
 * - `apiKeys` - API keys CRUD
 * - `billing` - Subscription and billing
 * - `webhooks` - Webhook management
 *
 * @example
 * ```typescript
 * const client = new GeoAPI({
 *   apiKey: 'apogeoapi_live_xxxxx'
 * });
 *
 * // Get countries
 * const countries = await client.geo.getCountries();
 *
 * // Login
 * const { access_token } = await client.auth.login({
 *   email: 'user@example.com',
 *   password: 'password123'
 * });
 *
 * // Get dashboard
 * const dashboard = await client.account.getDashboard();
 * ```
 */
export class GeoAPI {
  private httpClient: HttpClient;

  /**
   * Authentication client
   */
  public readonly auth: AuthClient;

  /**
   * Geography data client
   */
  public readonly geo: GeoClient;

  /**
   * User account client
   */
  public readonly account: AccountClient;

  /**
   * API keys management client
   */
  public readonly apiKeys: ApiKeysClient;

  /**
   * Billing and subscription client
   */
  public readonly billing: BillingClient;

  /**
   * Webhooks management client
   */
  public readonly webhooks: WebhooksClient;

  /**
   * Create a new Geo API client
   *
   * @param config - SDK configuration
   *
   * @example
   * ```typescript
   * // With API key (recommended for client-side)
   * const client = new GeoAPI({
   *   apiKey: 'apogeoapi_live_xxxxx'
   * });
   *
   * // With JWT token (for server-side after login)
   * const client = new GeoAPI({
   *   token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
   * });
   *
   * // With custom configuration
   * const client = new GeoAPI({
   *   apiKey: 'apogeoapi_live_xxxxx',
   *   baseURL: 'https://api.yourcompany.com/v1',
   *   timeout: 30000,
   *   retries: 3,
   *   debug: true
   * });
   * ```
   */
  constructor(config: SDKConfig) {
    // Validate config
    if (!config.apiKey && !config.token) {
      throw new Error(
        'GeoAPI SDK requires either apiKey or token for authentication'
      );
    }

    // Initialize HTTP client
    this.httpClient = new HttpClient(config);

    // Initialize all clients
    this.auth = new AuthClient(this.httpClient);
    this.geo = new GeoClient(this.httpClient);
    this.account = new AccountClient(this.httpClient);
    this.apiKeys = new ApiKeysClient(this.httpClient);
    this.billing = new BillingClient(this.httpClient);
    this.webhooks = new WebhooksClient(this.httpClient);
  }

  /**
   * Update authentication token
   *
   * Useful after login or token refresh
   *
   * @param token - New JWT token
   */
  public setToken(token: string): void {
    this.httpClient.setToken(token);
  }

  /**
   * Update API key
   *
   * @param apiKey - New API key
   */
  public setApiKey(apiKey: string): void {
    this.httpClient.setApiKey(apiKey);
  }
}

// Export all types
export * from './types';

// Export individual clients for advanced use cases
export { AuthClient } from './clients/auth.client';
export { GeoClient } from './clients/geo.client';
export { AccountClient } from './clients/account.client';
export { ApiKeysClient } from './clients/api-keys.client';
export { BillingClient } from './clients/billing.client';
export { WebhooksClient } from './clients/webhooks.client';

// Default export
export default GeoAPI;
