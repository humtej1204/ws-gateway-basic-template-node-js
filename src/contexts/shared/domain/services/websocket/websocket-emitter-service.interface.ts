import { ChannelManager } from "../../../infraestructure/services/websockets/channel-manager";

export interface IWebSocketEmitterService {
  setChannelManager(cm: ChannelManager): void;
  sendToClient(userId: string, message: object): void;
  sendToReadOnlyChannel(code: string, message: object): void;
  sendToGlobalChannel(message: object): void;
}
