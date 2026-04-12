/**
 * Example tests for GeoClient
 *
 * To run these tests, install Jest:
 * npm install --save-dev jest @types/jest ts-jest
 *
 * Then run: npm test
 */

import { GeoClient } from '../src/clients/geo.client';
import { HttpClient } from '../src/utils/http-client';
import { Country, State } from '../src/types';

// Mock HttpClient
jest.mock('../src/utils/http-client');

describe('GeoClient', () => {
  let geoClient: GeoClient;
  let mockHttpClient: jest.Mocked<HttpClient>;

  beforeEach(() => {
    mockHttpClient = new HttpClient({
      apiKey: 'test_key'
    }) as jest.Mocked<HttpClient>;

    geoClient = new GeoClient(mockHttpClient);
  });

  describe('getCountries', () => {
    it('should fetch all countries', async () => {
      const mockCountries: Country[] = [
        {
          id: 1,
          name: 'United States',
          iso2: 'US',
          iso3: 'USA',
          capital: 'Washington',
          region: 'Americas',
          subregion: 'North America',
          currency: 'USD',
          phoneCode: '+1',
          latitude: 38.0,
          longitude: -97.0,
          emoji: '🇺🇸'
        }
      ];

      mockHttpClient.get.mockResolvedValue(mockCountries);

      const result = await geoClient.getCountries();

      expect(mockHttpClient.get).toHaveBeenCalledWith(
        '/geo/countries',
        { params: {} }
      );
      expect(result).toEqual(mockCountries);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('United States');
    });

    it('should handle pagination parameters', async () => {
      mockHttpClient.get.mockResolvedValue([]);

      await geoClient.getCountries(10, 20);

      expect(mockHttpClient.get).toHaveBeenCalledWith(
        '/geo/countries',
        { params: { limit: 10, offset: 20 } }
      );
    });
  });

  describe('getCountryByIso', () => {
    it('should fetch country by ISO2 code', async () => {
      const mockCountry: Country = {
        id: 1,
        name: 'United States',
        iso2: 'US',
        iso3: 'USA',
        capital: 'Washington',
        region: 'Americas',
        subregion: 'North America',
        currency: 'USD',
        phoneCode: '+1',
        latitude: 38.0,
        longitude: -97.0,
        emoji: '🇺🇸'
      };

      mockHttpClient.get.mockResolvedValue(mockCountry);

      const result = await geoClient.getCountryByIso('us');

      expect(mockHttpClient.get).toHaveBeenCalledWith('/geo/countries/US');
      expect(result.name).toBe('United States');
    });

    it('should convert ISO code to uppercase', async () => {
      mockHttpClient.get.mockResolvedValue({} as Country);

      await geoClient.getCountryByIso('mx');

      expect(mockHttpClient.get).toHaveBeenCalledWith('/geo/countries/MX');
    });
  });

  describe('searchCities', () => {
    it('should search for cities with query', async () => {
      const mockCities = [
        {
          id: 1,
          name: 'New York',
          latitude: 40.7128,
          longitude: -74.0060,
          stateId: 1,
          countryId: 1
        }
      ];

      mockHttpClient.get.mockResolvedValue(mockCities);

      const result = await geoClient.searchCities('New York', 10);

      expect(mockHttpClient.get).toHaveBeenCalledWith('/geo/search', {
        params: { query: 'New York', type: 'city', limit: 10 }
      });
      expect(result).toEqual(mockCities);
    });
  });

  describe('error handling', () => {
    it('should propagate errors from HttpClient', async () => {
      const mockError = new Error('Network error');
      mockHttpClient.get.mockRejectedValue(mockError);

      await expect(geoClient.getCountries()).rejects.toThrow('Network error');
    });
  });
});
