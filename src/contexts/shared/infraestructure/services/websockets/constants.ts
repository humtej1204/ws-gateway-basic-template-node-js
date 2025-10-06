export const HEARTBEAT_INTERVAL_MS = 30 * 1000; // cada cuánto hacemos ping
export const HEARTBEAT_TIMEOUT_MS = 20 * 1000; // si no llega "pong" en este tiempo -> terminate
export const INACTIVE_GRACE_MS = 10 * 60 * 1000; // si no hay actividad en mucho tiempo
export const MAX_BUFFERED_BYTES = 5 * 1024 * 1024; // 5MB: corte por backpressure
