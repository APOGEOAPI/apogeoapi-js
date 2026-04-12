import { HttpClient } from '../utils/http-client';
import {
  BillingPortalResponse,
  CheckoutSessionResponse,
  Invoice,
  Tier,
} from '../types';

/**
 * BillingClient - Handles subscription and billing operations
 *
 * @example
 * ```typescript
 * const billing = new BillingClient(httpClient);
 *
 * // Upgrade to Professional tier
 * const checkout = await billing.createCheckoutSession('professional');
 * window.location.href = checkout.url; // Redirect to Stripe
 *
 * // Access billing portal
 * const portal = await billing.createPortalSession();
 * window.location.href = portal.url; // Manage subscription
 *
 * // Get invoices
 * const invoices = await billing.getInvoices();
 * ```
 */
export class BillingClient {
  constructor(private http: HttpClient) {}

  /**
   * Create Stripe Checkout session for subscription upgrade
   *
   * Returns a URL to redirect the user to Stripe Checkout
   *
   * @param tier - Target tier ('starter', 'professional', 'enterprise')
   * @param successUrl - URL to redirect after successful payment (optional)
   * @param cancelUrl - URL to redirect if user cancels (optional)
   * @returns Checkout session with redirect URL
   */
  async createCheckoutSession(
    tier: Exclude<Tier, 'free'>,
    successUrl?: string,
    cancelUrl?: string
  ): Promise<CheckoutSessionResponse> {
    const body: any = { tier };
    if (successUrl) body.successUrl = successUrl;
    if (cancelUrl) body.cancelUrl = cancelUrl;

    return this.http.post<CheckoutSessionResponse>(
      '/billing/create-checkout-session',
      body
    );
  }

  /**
   * Create Stripe Customer Portal session
   *
   * Returns a URL to redirect the user to Stripe Customer Portal
   * where they can manage their subscription, payment methods, and view invoices
   *
   * @param returnUrl - URL to return to after portal session (optional)
   * @returns Portal session with redirect URL
   */
  async createPortalSession(returnUrl?: string): Promise<BillingPortalResponse> {
    const body: any = {};
    if (returnUrl) body.returnUrl = returnUrl;

    return this.http.post<BillingPortalResponse>(
      '/billing/create-portal-session',
      body
    );
  }

  /**
   * Get all invoices for the current user
   *
   * @param limit - Maximum number of invoices to return (optional)
   * @returns Array of invoices
   */
  async getInvoices(limit?: number): Promise<Invoice[]> {
    const params: any = {};
    if (limit) params.limit = limit;

    return this.http.get<Invoice[]>('/billing/invoices', { params });
  }

  /**
   * Get specific invoice by ID
   *
   * @param invoiceId - Stripe invoice ID
   * @returns Invoice data
   */
  async getInvoice(invoiceId: string): Promise<Invoice> {
    return this.http.get<Invoice>(`/billing/invoices/${invoiceId}`);
  }

  /**
   * Cancel subscription at end of current billing period
   *
   * User will keep access until period ends, then downgrade to free tier
   *
   * @returns Success response
   */
  async cancelSubscription(): Promise<{ message: string }> {
    return this.http.post<{ message: string }>('/billing/cancel-subscription');
  }

  /**
   * Reactivate a canceled subscription before period ends
   *
   * @returns Success response
   */
  async reactivateSubscription(): Promise<{ message: string }> {
    return this.http.post<{ message: string }>(
      '/billing/reactivate-subscription'
    );
  }
}
