export const AVAILABLE_APPS = [
  'auth-service',
  'payment-gateway',
  'user-api',
  'notification-service',
  'analytics-engine',
  'database-connector',
  'cache-manager',
  'file-storage',
  'email-service',
  'logging-service',
];

export const EVENT_TYPES = ['error', 'warning', 'info'];

export const MESSAGE_TEMPLATES = {
  error: [
    'Failed to connect to database',
    'Authentication token expired',
    'Invalid request parameters',
    'Service unavailable',
    'Memory limit exceeded',
    'Connection timeout',
    'Invalid credentials',
    'File not found',
    'Permission denied',
    'Internal server error',
  ],
  warning: [
    'High memory usage detected',
    'Slow query execution',
    'Deprecated API endpoint used',
    'Rate limit approaching',
    'Cache miss rate increased',
    'Unusual activity detected',
    'Configuration value missing',
    'Retry attempt failed',
    'Resource usage above threshold',
    'Backup process delayed',
  ],
  info: [
    'User login successful',
    'Data synchronization completed',
    'Cache updated successfully',
    'Scheduled task executed',
    'Configuration reloaded',
    'Health check passed',
    'Backup created successfully',
    'New user registered',
    'Payment processed',
    'Email sent successfully',
  ],
};

export const INITIAL_PAGE_SIZE = 50;

export const API_DELAY_MS = 500;
export const TEST_DATA_COUNT = 5000;

export const SEARCH_DEBOUNCE_MS = 500;
