import { HttpClient } from '../utils/http-client';
import {
  AccountDashboard,
  UpdateProfileDto,
  ChangePasswordDto,
  UsageStats,
  UsageQuery,
} from '../types';

/**
 * AccountClient - Handles user account operations
 *
 * @example
 * ```typescript
 * const account = new AccountClient(httpClient);
 *
 * // Get dashboard data
 * const dashboard = await account.getDashboard();
 *
 * // Update profile
 * await account.updateProfile({ username: 'new_username' });
 *
 * // Get usage statistics
 * const usage = await account.getUsage({
 *   startDate: new Date('2024-01-01'),
 *   endDate: new Date('2024-01-31'),
 *   groupBy: 'day'
 * });
 * ```
 */
export class AccountClient {
  constructor(private http: HttpClient) {}

  /**
   * Get account dashboard with all information
   *
   * Includes:
   * - User profile
   * - Subscription details
   * - Usage statistics
   * - Tier limits
   * - API keys count
   *
   * @returns Complete dashboard data
   */
  async getDashboard(): Promise<AccountDashboard> {
    return this.http.get<AccountDashboard>('/account/dashboard');
  }

  /**
   * Update user profile
   *
   * @param data - Profile update data (username, email)
   * @returns Success response
   */
  async updateProfile(data: UpdateProfileDto): Promise<{ message: string }> {
    return this.http.put<{ message: string }>('/account/profile', data);
  }

  /**
   * Change password
   *
   * @param data - Password change data (currentPassword, newPassword)
   * @returns Success response
   */
  async changePassword(data: ChangePasswordDto): Promise<{ message: string }> {
    return this.http.put<{ message: string }>('/account/password', data);
  }

  /**
   * Get usage statistics
   *
   * @param query - Query parameters (startDate, endDate, groupBy)
   * @returns Array of usage statistics
   */
  async getUsage(query?: UsageQuery): Promise<UsageStats[]> {
    return this.http.get<UsageStats[]>('/account/usage', {
      params: query as any,
    });
  }

  /**
   * Delete account permanently
   *
   * **Warning:** This action is irreversible
   *
   * @returns Success response
   */
  async deleteAccount(): Promise<{ message: string }> {
    return this.http.delete<{ message: string }>('/account');
  }
}
