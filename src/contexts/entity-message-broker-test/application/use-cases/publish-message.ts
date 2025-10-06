import { IAppContext } from "../../../shared/domain/app-context/app-context.interface";
import { IResult, Result } from "../../../shared/domain/dto/result.dto";
import { errorHandler } from "../../../shared/domain/error/error-handler";
import { IMessageBrokerMessages } from "../../../shared/domain/services/message-broker/interfaces/message-broker-message.interface";
import { IMessageBrokerPublisherService } from "../../../shared/domain/services/message-broker/interfaces/message-broker-publisher-service.interface";
import { MESSAGE_BROKER_CHANNELS } from "../../../shared/domain/services/message-broker/message-broker.enums";

export class PublishMessage {
  private readonly messageBrokerPublisher: IMessageBrokerPublisherService;

  constructor(private readonly context: IAppContext) {
    this.messageBrokerPublisher = this.context.services.messageBrokerPublisher;
  }

  async execute(data: IMessageBrokerMessages): Promise<IResult<string>> {
    try {
      await this.messageBrokerPublisher.publish(
        MESSAGE_BROKER_CHANNELS.messageChannelGlobal,
        data
      );

      return Result.Success("OK");
    } catch (error) {
      throw errorHandler(error);
    }
  }
}
