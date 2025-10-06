import { IAppContext } from "../../shared/domain/app-context/app-context.interface";
import { IMessageBrokerMessages } from "../../shared/domain/services/message-broker/interfaces/message-broker-message.interface";
import { PublishMessage } from "./use-cases/publish-message";

export class EntityMessageBrokerTestUseCases {
  private readonly publishMessageUseCase: PublishMessage;

  constructor(readonly appContext: IAppContext) {
    this.publishMessageUseCase = new PublishMessage(this.appContext);
  }

  publishMessage(data: IMessageBrokerMessages) {
    return this.publishMessageUseCase.execute(data);
  }
}
