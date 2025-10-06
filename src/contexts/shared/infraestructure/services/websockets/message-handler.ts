import { IAppContext } from "../../../domain/app-context/app-context.interface";
import { IMessageBrokerPublisherService } from "../../../domain/services/message-broker/interfaces/message-broker-publisher-service.interface";
import { MESSAGE_BROKER_CHANNELS } from "../../../domain/services/message-broker/message-broker.enums";
import { ExtendedClient } from "../../../domain/services/websocket/extended-client.interface";
import { IWebSocketMessage } from "../../../domain/services/websocket/message.interface";
import { appConsole } from "../../utils/app-console";
import { ChannelManager } from "./channel-manager";
import { Channels, ChannelType, resolveChannelType } from "./channels.config";

export class SocketMessageHandler {
  private readonly messageBrokerPublisher: IMessageBrokerPublisherService;

  constructor(
    private readonly context: IAppContext,
    private readonly channels: ChannelManager
  ) {
    this.messageBrokerPublisher = this.context.services.messageBrokerPublisher;
  }

  async handle(
    client: ExtendedClient,
    message: IWebSocketMessage
  ): Promise<void> {
    const actions: Record<string, any> = {
      broadcast_event: this.broadcastEventHandler.bind(this),
      identify: this.identify.bind(this),
      subscribe: this.subscribeChannel.bind(this),
      unsubscribe: this.unsubscribeChannel.bind(this),
      unsubscribe_all: this.unsubscribeAllChannels.bind(this),
      ping: this.pingHandler.bind(this),
    };
    const selectedAction = actions[message.action];
    if (!selectedAction)
      appConsole.info(`[Socket] Acción desconocida: ${message.action}`);

    await selectedAction(client, message);
  }

  identify(client: ExtendedClient, message: IWebSocketMessage) {
    const { user_id } = message;

    if (user_id) {
      // TODO: add token validation message.token

      client.user_id = String(user_id);
      client.isGuest = false;

      this.channels.subscribe(client, Channels.user(client.user_id));
      client.send(
        JSON.stringify({ action: "identified", user_id: client.user_id })
      );
      return;
    }

    client.isGuest = true;
    client.send(JSON.stringify({ action: "identified", mode: "guest" }));
  }

  subscribeChannel(client: ExtendedClient, message: IWebSocketMessage) {
    const channel = message?.channel;

    if (typeof channel !== "string" || channel.length === 0) {
      client.send(
        JSON.stringify({
          action: "error",
          code: 400,
          reason: "invalid_channel",
        })
      );
      return;
    }

    const type: ChannelType | null = resolveChannelType(channel);
    if (!type) {
      client.send(
        JSON.stringify({
          action: "error",
          code: 403,
          reason: "channel_not_allowed",
        })
      );
      return;
    }

    if (type === "private") {
      const target = channel.split(":")[1];

      if (!client.user_id || client.user_id !== target) {
        client.send(
          JSON.stringify({
            action: "error",
            code: 403,
            reason: "auth_required",
          })
        );
        return;
      }
    }

    this.channels.subscribe(client, channel);
    client.send(JSON.stringify({ action: "subscribed", channel: channel }));
  }

  unsubscribeChannel(client: ExtendedClient, message: IWebSocketMessage) {
    const channel = message?.channel;

    if (typeof channel !== "string" || channel.length === 0) {
      client.send(
        JSON.stringify({
          action: "error",
          code: 400,
          reason: "invalid_channel",
        })
      );
      return;
    }

    this.channels.unsubscribe(client, channel);
    client.send(JSON.stringify({ action: "unsubscribed", channel: channel }));
  }

  unsubscribeAllChannels(client: ExtendedClient, _message: any) {
    this.channels.unsubscribeAll(client);
    client.send(JSON.stringify({ action: "unsubscribed_all" }));
  }

  pingHandler(client: ExtendedClient, _message: IWebSocketMessage) {
    client.send(JSON.stringify({ action: "pong" }));
  }

  async broadcastEventHandler(
    _client: ExtendedClient,
    message: IWebSocketMessage
  ) {
    await this.messageBrokerPublisher.publish(
      MESSAGE_BROKER_CHANNELS.wsEvents,
      {
        body: message.data,
        code: message.code,
      }
    );
  }
}
