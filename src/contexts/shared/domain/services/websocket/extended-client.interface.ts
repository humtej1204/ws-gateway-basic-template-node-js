import WebSocket from "ws";

export interface ExtendedClient extends WebSocket {
  isGuest: boolean;
  user_id?: string;
  userAgent?: string;
  seChUaPlatform?: string | string[];
  secChUa?: string | string[];
  secChUaMobile?: string;
  pairs?: Set<string>;
  __isAlive?: boolean;
  __lastActivityAt?: number;
}
