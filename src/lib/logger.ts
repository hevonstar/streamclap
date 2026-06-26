const logger = {
  log: (level: string, message: any) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[${level}]`, message);
    }
  },
  info: (message: any) => {
    if (process.env.NODE_ENV === 'development') {
      console.info('[INFO]', message);
    }
  },
  warn: (message: any) => {
    console.warn('[WARN]', message);
  },
  error: (message: any) => {
    console.error('[ERROR]', message);
  },
};

export default logger;
