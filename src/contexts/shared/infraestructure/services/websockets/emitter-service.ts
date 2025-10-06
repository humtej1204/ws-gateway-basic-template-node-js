import { IWebSocketEmitterService } from "../../../domain/services/websocket/websocket-emitter-service.interface";
import { ChannelManager } from "./channel-manager";
import { Channels } from "./channels.config";

export class WebSocketEmitterService implements IWebSocketEmitterService {
  private channelManager?: ChannelManager;

  public setChannelManager(manager: ChannelManager) {
    this.channelManager = manager;
  }

  // Private Channels
  public sendToClient(userId: string, message: object): void {
    this.channelManager?.publish(Channels.user(userId), message);
  }

  // Read Only Channels
  public sendToReadOnlyChannel(code: string, message: object): void {
    this.channelManager?.publish(Channels.test_event(code), message);
  }

  // Global Channels
  public sendToGlobalChannel(message: object): void {
    this.channelManager?.publish(Channels.events.free_event, message);
  }
}

export const webSocketEmitterService = new WebSocketEmitterService();
