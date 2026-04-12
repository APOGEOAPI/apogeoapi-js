# Changelog

All notable changes to the apogeoapi will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-01-15

### Added
- Initial release of apogeoapi
- Full TypeScript support with complete type definitions
- **AuthClient** - Authentication (register, login, refresh token)
- **GeoClient** - Geography data (countries, states, cities, search)
- **AccountClient** - Account management (dashboard, profile, usage stats)
- **ApiKeysClient** - API keys CRUD operations
- **BillingClient** - Subscription and billing management
- **WebhooksClient** - Webhook configuration and logs
- Auto-retry logic with exponential backoff
- Rate limit handling with retry-after support
- Comprehensive error handling with typed errors
- Request/Response interceptors
- Configurable timeout and retry settings
- Debug mode for development
- Complete JSDoc documentation
- Extensive README with examples
- Example usage patterns document

### Features
- ✅ Automatic token management
- ✅ Type-safe API with full autocomplete
- ✅ Zero configuration required (sensible defaults)
- ✅ Works in Node.js and browser environments
- ✅ CommonJS and ESM support

### Documentation
- Complete README with quick start guide
- API reference for all clients
- Usage examples for common scenarios
- Error handling patterns
- Production best practices

## [1.0.1] - 2026-04-05

### Fixed
- Renamed package from `@geo-api/sdk` to `apogeoapi` across all documentation and source files
- Updated default base URL from placeholder `yourcompany.com` to `https://api.apogeoapi.com/v1`
- Updated `User-Agent` header to `apogeoapi/1.0.1`

## [Unreleased]

### Planned
- [ ] WebSocket support for real-time updates
- [ ] Batch operations support
- [ ] Response caching layer
- [ ] Request cancellation support
- [ ] GraphQL client (if API adds GraphQL)
- [ ] React hooks package (@geo-api/react)
- [ ] Vue composables package (@geo-api/vue)
