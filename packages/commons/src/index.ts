export type CustomType = {
  _type: 'test';
};

export function toUppercase(text = ''): string {
  return text.toUpperCase();
}

export {
  configureLogging,
  consoleAppender,
  getLogger,
  parseLevels,
  type Appender,
  type Level,
  type LogRecord,
} from './logger';
