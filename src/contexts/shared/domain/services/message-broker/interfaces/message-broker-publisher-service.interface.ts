import { MESSAGE_BROKER_CHANNELS } from "../message-broker.enums";
import { IMessageBrokerMessages } from "./message-broker-message.interface";

export interface IMessageBrokerPublisherService {
  publish(
    channel: MESSAGE_BROKER_CHANNELS,
    message: IMessageBrokerMessages
  ): Promise<void>;
}
