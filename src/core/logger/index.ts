/**
 * SoccerMatch Core — Centralización de Logger
 */

/* eslint-disable no-console */
export const logger = {
  info: (msg: string, ...args: unknown[]) => {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[INFO] [SoccerMatch] ${msg}`, ...args);
    }
  },
  warn: (msg: string, ...args: unknown[]) => {
    console.warn(`[WARN] [SoccerMatch] ${msg}`, ...args);
  },
  error: (msg: string, ...args: unknown[]) => {
    console.error(`[ERROR] [SoccerMatch] ${msg}`, ...args);
  },
};
