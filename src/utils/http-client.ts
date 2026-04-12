import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import axiosRetry from 'axios-retry';
import { SDKConfig, GeoAPIError, APIError } from '../types';

/**
 * Base HTTP client with retry logic and error handling
 */
export class HttpClient {
  private client: AxiosInstance;
  private config: SDKConfig;

  constructor(config: SDKConfig) {
    this.config = {
      baseURL: config.baseURL || 'https://api.apogeoapi.com/v1',
      timeout: config.timeout || 30000,
      retries: config.retries || 3,
      debug: config.debug || false,
      ...config,
    };

    // Create axios instance
    this.client = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'apogeoapi-js/1.0.0',
      },
    });

    // Setup retry logic with exponential backoff
    axiosRetry(this.client, {
      retries: this.config.retries,
      retryDelay: axiosRetry.exponentialDelay,
      retryCondition: (error: AxiosError) => {
        // Retry on network errors or 5xx server errors
        return (
          axiosRetry.isNetworkOrIdempotentRequestError(error) ||
          (error.response?.status || 0) >= 500
        );
      },
      onRetry: (retryCount, error, requestConfig) => {
        if (this.config.debug) {
          console.log(
            `[SDK] Retry attempt ${retryCount} for ${requestConfig.url}`,
            error.message
          );
        }
      },
    });

    // Setup request interceptor for authentication
    this.client.interceptors.request.use(
      (config) => {
        // Add API Key if provided
        if (this.config.apiKey) {
          config.headers['X-API-Key'] = this.config.apiKey;
        }

        // Add JWT token if provided
        if (this.config.token) {
          config.headers['Authorization'] = `Bearer ${this.config.token}`;
        }

        if (this.config.debug) {
          console.log(`[SDK] ${config.method?.toUpperCase()} ${config.url}`);
        }

        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Setup response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => {
        if (this.config.debug) {
          console.log(
            `[SDK] Response ${response.status} from ${response.config.url}`
          );
        }
        return response;
      },
      (error: AxiosError<APIError>) => {
        return Promise.reject(this.handleError(error));
      }
    );
  }

  /**
   * Handle and transform API errors
   */
  private handleError(error: AxiosError<APIError>): GeoAPIError {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      return new GeoAPIError(
        data?.message || error.message,
        status,
        data
      );
    } else if (error.request) {
      // Request was made but no response received
      return new GeoAPIError(
        'No response from server. Please check your network connection.',
        0
      );
    } else {
      // Something else happened
      return new GeoAPIError(error.message, 0);
    }
  }

  /**
   * Update authentication token
   */
  public setToken(token: string): void {
    this.config.token = token;
  }

  /**
   * Update API key
   */
  public setApiKey(apiKey: string): void {
    this.config.apiKey = apiKey;
  }

  /**
   * GET request
   */
  public async get<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.client.get(url, config);
    return response.data;
  }

  /**
   * POST request
   */
  public async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.client.post(url, data, config);
    return response.data;
  }

  /**
   * PUT request
   */
  public async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.client.put(url, data, config);
    return response.data;
  }

  /**
   * DELETE request
   */
  public async delete<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.client.delete(url, config);
    return response.data;
  }

  /**
   * PATCH request
   */
  public async patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.client.patch(url, data, config);
    return response.data;
  }
}
