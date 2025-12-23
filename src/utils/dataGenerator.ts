import { v4 as uuidv4 } from 'uuid';
import {
  AVAILABLE_APPS,
  EVENT_TYPES,
  MESSAGE_TEMPLATES,
} from '../config/constants';
import type { TSysLogEvent } from '../types/sysLog';

function getRandomElement<T>(array: readonly T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomDate(startDate: Date, endDate: Date): Date {
  const start = startDate.getTime();
  const end = endDate.getTime();
  return new Date(start + Math.random() * (end - start));
}

function generateEvent(index: number): TSysLogEvent {
  const type = getRandomElement(EVENT_TYPES) as TSysLogEvent['type'];
  const app = getRandomElement(AVAILABLE_APPS);
  const messageTemplate = getRandomElement(MESSAGE_TEMPLATES[type]);
  const message = `${messageTemplate} [${app}] #${index}`;

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const date = getRandomDate(thirtyDaysAgo, now);

  return {
    uniqueId: uuidv4(),
    type,
    date,
    app,
    message,
  };
}

export function generateTestData(count: number = 5000): TSysLogEvent[] {
  const events: TSysLogEvent[] = [];

  for (let i = 0; i < count; i++) {
    events.push(generateEvent(i));
  }

  return events.sort((a, b) => b.date.getTime() - a.date.getTime());
}
