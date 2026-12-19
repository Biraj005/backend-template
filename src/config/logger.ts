import winston from 'winston';
import { env } from './env';

const developmentFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.printf(({ timestamp, level, message, ...meta }) => {
    const extra = Object.keys(meta).length ? JSON.stringify(meta) : '';

    return `${timestamp} [${level}]: ${message} ${extra}`;
  }),
);

const productionFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json(),
);

export const logger = winston.createLogger({
  level: env.LOG_LEVEL,
  defaultMeta: {
    service: env.SERVICE_NAME,
  },
  format: env.NODE_ENV === 'development' ? developmentFormat : productionFormat,
  transports: [new winston.transports.Console()],
});
