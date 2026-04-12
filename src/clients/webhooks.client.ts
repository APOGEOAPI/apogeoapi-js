import { HttpClient } from '../utils/http-client';
import {
  Webhook,
  CreateWebhookDto,
  UpdateWebhookDto,
  WebhookLog,
} from '../types';

/**
 * WebhooksClient - Handles webhook management
 *
 * @example
 * ```typescript
 * const webhooks = new WebhooksClient(httpClient);
 *
 * // Create webhook
 * const webhook = await webhooks.create({
 *   url: 'https://myapp.com/webhooks/geo-api',
 *   events: ['usage.quota_warning', 'subscription.updated']
 * });
 * console.log('Webhook secret:', webhook.secret); // Use for validation
 *
 * // List webhooks
 * const allWebhooks = await webhooks.list();
 *
 * // Test webhook
 * await webhooks.test(webhook.id);
 *
 * // Get delivery logs
 * const logs = await webhooks.getLogs(webhook.id);
 * ```
 */
export class WebhooksClient {
  constructor(private http: HttpClient) {}

  /**
   * List all webhooks for the current user
   *
   * @returns Array of webhooks
   */
  async list(): Promise<Webhook[]> {
    return this.http.get<Webhook[]>('/webhooks');
  }

  /**
   * Get specific webhook by ID
   *
   * @param id - Webhook ID
   * @returns Webhook data
   */
  async get(id: string): Promise<Webhook> {
    return this.http.get<Webhook>(`/webhooks/${id}`);
  }

  /**
   * Create a new webhook
   *
   * **Important:** Save the webhook secret for validating incoming webhooks
   *
   * @param data - Webhook creation data (url, events)
   * @returns Newly created webhook with secret
   */
  async create(data: CreateWebhookDto): Promise<Webhook> {
    return this.http.post<Webhook>('/webhooks', data);
  }

  /**
   * Update webhook
   *
   * Can update URL, events, or activate/deactivate
   *
   * @param id - Webhook ID
   * @param data - Update data (url, events, isActive)
   * @returns Updated webhook
   */
  async update(id: string, data: UpdateWebhookDto): Promise<Webhook> {
    return this.http.put<Webhook>(`/webhooks/${id}`, data);
  }

  /**
   * Delete webhook permanently
   *
   * **Warning:** This action is irreversible
   *
   * @param id - Webhook ID
   * @returns Success response
   */
  async delete(id: string): Promise<{ message: string }> {
    return this.http.delete<{ message: string }>(`/webhooks/${id}`);
  }

  /**
   * Send a test event to the webhook
   *
   * Useful for testing webhook configuration and endpoint availability
   *
   * @param id - Webhook ID
   * @returns Success response
   */
  async test(id: string): Promise<{ message: string; success: boolean }> {
    return this.http.post<{ message: string; success: boolean }>(
      `/webhooks/${id}/test`
    );
  }

  /**
   * Get delivery logs for a webhook
   *
   * Shows history of webhook deliveries including success/failure status
   *
   * @param id - Webhook ID
   * @param limit - Maximum number of logs to return (optional)
   * @returns Array of webhook delivery logs
   */
  async getLogs(id: string, limit?: number): Promise<WebhookLog[]> {
    const params: any = {};
    if (limit) params.limit = limit;

    return this.http.get<WebhookLog[]>(`/webhooks/${id}/logs`, { params });
  }

  /**
   * Deactivate webhook without deleting it
   *
   * @param id - Webhook ID
   * @returns Updated webhook
   */
  async deactivate(id: string): Promise<Webhook> {
    return this.update(id, { isActive: false });
  }

  /**
   * Reactivate a deactivated webhook
   *
   * @param id - Webhook ID
   * @returns Updated webhook
   */
  async activate(id: string): Promise<Webhook> {
    return this.update(id, { isActive: true });
  }
}
