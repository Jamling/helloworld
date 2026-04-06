const winston = require('winston');
require('winston-daily-rotate-file');

const path = require('path');

const logDir = path.resolve(__dirname, '..', 'logs');
const normalLog = path.resolve(logDir, 'combined.log');
const errorLog = path.resolve(logDir, 'error.log');

const dailyLogFormat = new (winston.transports.DailyRotateFile)({
    filename: 'application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    dirname: logDir,
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d'
  });

const alignedWithTime = winston.format.combine(
  winston.format.timestamp(),
  winston.format.align(),
  winston.format.printf(info => `${info.timestamp} ${info.level}: ${info.message}`)
);

const alignedWithColorsAndTime = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp(),
  winston.format.align(),
  winston.format.printf(info => `${info.timestamp} ${info.level}: ${info.message}`)
);

const logger = winston.createLogger(
    {
      level: 'info',
      format: alignedWithTime,
      defaultMeta: { service: 'user-service' },
      transports: [
        //
        // - Write to all logs with level `info` and below to `combined.log` 
        // - Write all logs error (and below) to `error.log`.
        //
        new winston.transports.File({ filename: errorLog, level: 'error' }),
        dailyLogFormat
      ]
    }
);


logger.add(new winston.transports.Console({
    format: alignedWithColorsAndTime
}));


exports.logger = logger;

