import { HttpClient } from '../utils/http-client';
import {
  RegisterDto,
  LoginDto,
  AuthResponse,
  RefreshTokenDto,
  User,
} from '../types';

/**
 * AuthClient - Handles authentication operations
 *
 * @example
 * ```typescript
 * const auth = new AuthClient(httpClient);
 *
 * // Register new user
 * const { user, access_token } = await auth.register({
 *   email: 'user@example.com',
 *   password: 'securePassword123',
 *   username: 'johndoe'
 * });
 *
 * // Login
 * const tokens = await auth.login({
 *   email: 'user@example.com',
 *   password: 'securePassword123'
 * });
 *
 * // Refresh token
 * const newTokens = await auth.refreshToken({ refresh_token: 'xxx' });
 * ```
 */
export class AuthClient {
  constructor(private http: HttpClient) {}

  /**
   * Register a new user
   *
   * @param data - Registration data (email, password, username)
   * @returns Auth response with user data and tokens
   */
  async register(data: RegisterDto): Promise<AuthResponse> {
    return this.http.post<AuthResponse>('/auth/register', data);
  }

  /**
   * Login with email and password
   *
   * @param data - Login credentials (email, password)
   * @returns Auth response with user data and tokens
   */
  async login(data: LoginDto): Promise<AuthResponse> {
    const response = await this.http.post<AuthResponse>('/auth/login', data);

    // Auto-update token in http client
    if (response.access_token) {
      this.http.setToken(response.access_token);
    }

    return response;
  }

  /**
   * Refresh access token using refresh token
   *
   * @param data - Refresh token data
   * @returns New auth tokens
   */
  async refreshToken(data: RefreshTokenDto): Promise<AuthResponse> {
    const response = await this.http.post<AuthResponse>('/auth/refresh', data);

    // Auto-update token in http client
    if (response.access_token) {
      this.http.setToken(response.access_token);
    }

    return response;
  }

  /**
   * Get current user profile
   *
   * @returns Current user data
   */
  async getProfile(): Promise<User> {
    return this.http.get<User>('/auth/profile');
  }

  /**
   * Logout (client-side token removal)
   * Note: Backend doesn't have logout endpoint (JWT is stateless)
   */
  logout(): void {
    this.http.setToken('');
  }
}
