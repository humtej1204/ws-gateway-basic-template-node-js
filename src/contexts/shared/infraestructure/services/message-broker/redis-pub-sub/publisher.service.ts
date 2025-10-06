import { RedisClientType } from "redis";
import { messageBrokerConnection } from "./conection";
import { errorHandler } from "../../../../domain/error/error-handler";
import { IMessageBrokerPublisherService } from "../../../../domain/services/message-broker/interfaces/message-broker-publisher-service.interface";
import { IMessageBrokerMessages } from "../../../../domain/services/message-broker/interfaces/message-broker-message.interface";
import { MESSAGE_BROKER_CHANNELS } from "../../../../domain/services/message-broker/message-broker.enums";

export class MessageBrokerPublisherService
  implements IMessageBrokerPublisherService
{
  private readonly client: RedisClientType;

  constructor() {
    this.client = messageBrokerConnection.publisherClient;
  }

  async publish(
    channel: MESSAGE_BROKER_CHANNELS,
    message: IMessageBrokerMessages
  ): Promise<void> {
    try {
      const messageToSend = JSON.stringify(message);
      await this.client.publish(channel, messageToSend);
    } catch (error) {
      throw errorHandler(error);
    }
  }
}
