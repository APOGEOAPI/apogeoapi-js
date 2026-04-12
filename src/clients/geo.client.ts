import { HttpClient } from '../utils/http-client';
import {
  Country,
  State,
  City,
  GeoSearchParams,
  PaginatedResponse,
} from '../types';

/**
 * GeoClient - Handles geography data queries
 *
 * @example
 * ```typescript
 * const geo = new GeoClient(httpClient);
 *
 * // Get all countries
 * const countries = await geo.getCountries();
 *
 * // Get country by ISO code
 * const usa = await geo.getCountryByIso('US');
 *
 * // Get states of a country
 * const usStates = await geo.getStates('US');
 *
 * // Search for cities
 * const cities = await geo.searchCities({ query: 'New York', limit: 10 });
 * ```
 */
export class GeoClient {
  constructor(private http: HttpClient) {}

  /**
   * Get all countries
   *
   * @param limit - Maximum number of results (optional)
   * @param offset - Pagination offset (optional)
   * @returns Array of countries
   */
  async getCountries(limit?: number, offset?: number): Promise<Country[]> {
    const params: any = {};
    if (limit) params.limit = limit;
    if (offset) params.offset = offset;

    return this.http.get<Country[]>('/geo/countries', { params });
  }

  /**
   * Get country by ISO2 code
   *
   * @param iso2 - ISO2 country code (e.g., 'US', 'CA', 'MX')
   * @returns Country data
   */
  async getCountryByIso(iso2: string): Promise<Country> {
    return this.http.get<Country>(`/geo/countries/${iso2.toUpperCase()}`);
  }

  /**
   * Get states/provinces of a country
   *
   * @param countryIso2 - ISO2 country code
   * @param limit - Maximum number of results (optional)
   * @param offset - Pagination offset (optional)
   * @returns Array of states
   */
  async getStates(
    countryIso2: string,
    limit?: number,
    offset?: number
  ): Promise<State[]> {
    const params: any = {};
    if (limit) params.limit = limit;
    if (offset) params.offset = offset;

    return this.http.get<State[]>(
      `/geo/countries/${countryIso2.toUpperCase()}/states`,
      { params }
    );
  }

  /**
   * Get state by ID
   *
   * @param stateId - State ID
   * @returns State data
   */
  async getStateById(stateId: number): Promise<State> {
    return this.http.get<State>(`/geo/states/${stateId}`);
  }

  /**
   * Get cities of a state
   *
   * @param stateId - State ID
   * @param limit - Maximum number of results (optional)
   * @param offset - Pagination offset (optional)
   * @returns Array of cities
   */
  async getCities(
    stateId: number,
    limit?: number,
    offset?: number
  ): Promise<City[]> {
    const params: any = {};
    if (limit) params.limit = limit;
    if (offset) params.offset = offset;

    return this.http.get<City[]>(`/geo/states/${stateId}/cities`, { params });
  }

  /**
   * Get city by ID
   *
   * @param cityId - City ID
   * @returns City data
   */
  async getCityById(cityId: number): Promise<City> {
    return this.http.get<City>(`/geo/cities/${cityId}`);
  }

  /**
   * Search for countries, states, or cities
   *
   * @param params - Search parameters (query, limit, offset, type)
   * @returns Paginated search results
   */
  async search(params: GeoSearchParams): Promise<PaginatedResponse<any>> {
    return this.http.get<PaginatedResponse<any>>('/geo/search', { params });
  }

  /**
   * Search specifically for countries
   *
   * @param query - Search query
   * @param limit - Maximum number of results (optional)
   * @returns Array of matching countries
   */
  async searchCountries(query: string, limit?: number): Promise<Country[]> {
    return this.http.get<Country[]>('/geo/search', {
      params: { query, type: 'country', limit },
    });
  }

  /**
   * Search specifically for states
   *
   * @param query - Search query
   * @param limit - Maximum number of results (optional)
   * @returns Array of matching states
   */
  async searchStates(query: string, limit?: number): Promise<State[]> {
    return this.http.get<State[]>('/geo/search', {
      params: { query, type: 'state', limit },
    });
  }

  /**
   * Search specifically for cities
   *
   * @param query - Search query
   * @param limit - Maximum number of results (optional)
   * @returns Array of matching cities
   */
  async searchCities(query: string, limit?: number): Promise<City[]> {
    return this.http.get<City[]>('/geo/search', {
      params: { query, type: 'city', limit },
    });
  }
}
