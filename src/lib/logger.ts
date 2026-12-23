type Level = 'debug' | 'info' | 'warn' | 'error';
const order: Record<Level, number> = { debug: 0, info: 1, warn: 2, error: 3 };

export interface LogContext {
  [key: string]: string | number | boolean | undefined;
}

export function createLogger(minLevel: Level = 'info') {
  const emit = (level: Level, message: string, context: LogContext = {}) => {
    if (order[level] < order[minLevel]) return;
    const entry = JSON.stringify({ ts: new Date().toISOString(), level, message, ...context });
    if (level === 'error') console.error(entry);
    else if (level === 'warn') console.warn(entry);
    // Info/debug are kept out of noisy production console unless debug logger is injected.
    else if (typeof window !== 'undefined' && window.localStorage.getItem('biovia:debug') === '1') {
      console.warn(entry);
    }
  };
  return {
    debug: (m: string, c?: LogContext) => emit('debug', m, c),
    info: (m: string, c?: LogContext) => emit('info', m, c),
    warn: (m: string, c?: LogContext) => emit('warn', m, c),
    error: (m: string, c?: LogContext) => emit('error', m, c),
  };
}

export const logger = createLogger();
