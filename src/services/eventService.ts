import { API_DELAY_MS, TEST_DATA_COUNT } from '../config';
import type {
  TEventListParams,
  TEventListResponse,
  TSysLogEvent,
} from '../types/sysLog';
import { generateTestData } from '../utils/dataGenerator';

const allEvents: TSysLogEvent[] = generateTestData(TEST_DATA_COUNT);

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function filterEvents(
  events: TSysLogEvent[],
  searchText?: string,
  dateFrom?: Date,
  dateTo?: Date,
  app?: string
): TSysLogEvent[] {
  return events.filter((event) => {
    if (searchText?.trim()) {
      const searchLower = searchText.toLowerCase();
      if (!event.message.toLowerCase().includes(searchLower)) {
        return false;
      }
    }

    if (app?.trim()) {
      if (event.app.toLowerCase() !== app.toLowerCase()) return false;
    }

    if (dateFrom) {
      const dateFromStart = new Date(dateFrom);
      dateFromStart.setHours(0, 0, 0, 0);
      const eventDate = new Date(event.date);
      eventDate.setHours(0, 0, 0, 0);

      if (eventDate < dateFromStart) return false;
    }

    if (dateTo) {
      const dateToEndOfDay = new Date(dateTo);
      dateToEndOfDay.setHours(23, 59, 59, 999);

      if (event.date > dateToEndOfDay) return false;
    }

    return true;
  });
}

export const getEventList = async ({
  pageSize,
  pageNum,
  searchText,
  dateFrom,
  dateTo,
  app,
}: TEventListParams): Promise<TEventListResponse> => {
  await delay(API_DELAY_MS);

  try {
    const filteredEvents = filterEvents(
      allEvents,
      searchText,
      dateFrom,
      dateTo,
      app
    );
    const totalCount = filteredEvents.length;

    const startIndex = (pageNum - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedEvents = filteredEvents.slice(startIndex, endIndex);

    const hasMore = endIndex < totalCount;

    return {
      events: paginatedEvents,
      totalCount,
      hasMore,
    };
  } catch (error) {
    console.error('Error fetching events:', error);
    throw new Error('Failed to fetch events');
  }
};
