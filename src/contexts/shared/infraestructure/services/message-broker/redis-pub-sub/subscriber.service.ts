import { RedisClientType } from "redis";
import { IAppContext } from "../../../../domain/app-context/app-context.interface";
import { errorHandler } from "../../../../domain/error/error-handler";
import { IMessageBrokerSubscriberService } from "../../../../domain/services/message-broker/interfaces/message-broker-subscriber-service.interface";
import { MESSAGE_BROKER_CHANNELS } from "../../../../domain/services/message-broker/message-broker.enums";
import { messageBrokerConnection } from "./conection";
import { MessageHandler } from "./message-handler";

export class MessageBrokerSubscriberService
  implements IMessageBrokerSubscriberService
{
  private readonly client: RedisClientType;
  private readonly messageHandler: MessageHandler;

  private readonly channels: MESSAGE_BROKER_CHANNELS[] = [
    MESSAGE_BROKER_CHANNELS.wsEvents,
    MESSAGE_BROKER_CHANNELS.messageChannelGlobal,
    MESSAGE_BROKER_CHANNELS.messageChannelMsToSocketGateway,
  ];

  constructor(private readonly appContext: IAppContext) {
    this.client = messageBrokerConnection.subscriberClient;
    this.messageHandler = new MessageHandler(this.appContext);

    this.subscribe();
  }

  private async subscribe() {
    try {
      for (const channel of this.channels) {
        const handler = this.messageHandler.handler.bind(this.messageHandler);
        await this.client.subscribe(String(channel), handler);
      }
    } catch (error) {
      throw errorHandler(error);
    }
  }
}
