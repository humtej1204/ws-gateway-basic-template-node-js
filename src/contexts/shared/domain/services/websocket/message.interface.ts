export interface IWebSocketMessage {
  user_id?: string;
  action: string;
  code: string;
  data: any;
  channel: string;
}
