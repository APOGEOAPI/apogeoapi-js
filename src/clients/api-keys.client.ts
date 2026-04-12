import { HttpClient } from '../utils/http-client';
import { ApiKey, CreateApiKeyDto, UpdateApiKeyDto } from '../types';

/**
 * ApiKeysClient - Handles API key management
 *
 * @example
 * ```typescript
 * const apiKeys = new ApiKeysClient(httpClient);
 *
 * // Create new API key
 * const newKey = await apiKeys.create({
 *   name: 'Production Key',
 *   expiresAt: new Date('2025-12-31')
 * });
 * console.log('Your API key:', newKey.key); // Save this!
 *
 * // List all keys
 * const keys = await apiKeys.list();
 *
 * // Revoke a key
 * await apiKeys.update(keyId, { isActive: false });
 * ```
 */
export class ApiKeysClient {
  constructor(private http: HttpClient) {}

  /**
   * List all API keys for the current user
   *
   * Note: The actual key value is only shown once during creation
   *
   * @returns Array of API keys (without key values)
   */
  async list(): Promise<ApiKey[]> {
    return this.http.get<ApiKey[]>('/api-keys');
  }

  /**
   * Get specific API key by ID
   *
   * @param id - API key ID
   * @returns API key data
   */
  async get(id: string): Promise<ApiKey> {
    return this.http.get<ApiKey>(`/api-keys/${id}`);
  }

  /**
   * Create a new API key
   *
   * **Important:** The full key value is only returned once.
   * Save it immediately!
   *
   * @param data - API key creation data (name, expiresAt)
   * @returns Newly created API key with full key value
   */
  async create(data: CreateApiKeyDto): Promise<ApiKey> {
    return this.http.post<ApiKey>('/api-keys', data);
  }

  /**
   * Update API key
   *
   * Can update name or activate/deactivate the key
   *
   * @param id - API key ID
   * @param data - Update data (name, isActive)
   * @returns Updated API key
   */
  async update(id: string, data: UpdateApiKeyDto): Promise<ApiKey> {
    return this.http.put<ApiKey>(`/api-keys/${id}`, data);
  }

  /**
   * Delete API key permanently
   *
   * **Warning:** This action is irreversible
   *
   * @param id - API key ID
   * @returns Success response
   */
  async delete(id: string): Promise<{ message: string }> {
    return this.http.delete<{ message: string }>(`/api-keys/${id}`);
  }

  /**
   * Deactivate (revoke) an API key without deleting it
   *
   * This is safer than deletion as it can be reactivated later
   *
   * @param id - API key ID
   * @returns Updated API key
   */
  async revoke(id: string): Promise<ApiKey> {
    return this.update(id, { isActive: false });
  }

  /**
   * Reactivate a previously revoked API key
   *
   * @param id - API key ID
   * @returns Updated API key
   */
  async activate(id: string): Promise<ApiKey> {
    return this.update(id, { isActive: true });
  }
}
