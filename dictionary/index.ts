export const dictionary = {
  app: {
    title: 'System logs',
    subtitle: 'View and filter system events',
  },
  filters: {
    title: 'Filters',
    reset: 'Reset',
    searchText: {
      label: 'Search by text',
      placeholder: 'Search by text message...',
    },
    app: {
      label: 'Application',
      all: 'All applications',
    },
    date: {
      label: 'Period',
      from: 'From',
      to: 'To',
    },
  },
  events: {
    found: 'Found events: {count}',
    allLoaded: 'All events loaded',
    notFound: 'Events not found',
    types: {
      error: 'Error',
      warning: 'Warning',
      info: 'Info',
    },
  },
  loading: 'Loading...',
  errors: {
    loadFailed: 'An error occurred while loading data',
  },
} as const;
