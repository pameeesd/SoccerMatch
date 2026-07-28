type Level = 'debug' | 'info' | 'warn' | 'error';
const ON = __DEV__;
function log(level: Level, ...args: unknown[]) {
  if (!ON && level === 'debug') return;
  // eslint-disable-next-line no-console
  (console[level] ?? console.log)('[SM]', ...args);
}
export const logger = {
  debug: (...a: unknown[]) => log('debug', ...a),
  info: (...a: unknown[]) => log('info', ...a),
  warn: (...a: unknown[]) => log('warn', ...a),
  error: (...a: unknown[]) => log('error', ...a),
};
