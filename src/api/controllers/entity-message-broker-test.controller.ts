import { EntityMessageBrokerTestUseCases } from "../../contexts/entity-message-broker-test/application/entity-message-broker-test.use-cases";
import { IAppContext } from "../../contexts/shared/domain/app-context/app-context.interface";
import { IMessageBrokerMessages } from "../../contexts/shared/domain/services/message-broker/interfaces/message-broker-message.interface";
import {
  Controller,
  IControllerData,
} from "../../contexts/shared/infraestructure/interceptors/controller.decorator";

@Controller
export class EntityMessageBrokerTestController {
  private readonly entityMessageBrokerTestUseCases: EntityMessageBrokerTestUseCases;

  constructor(readonly context: IAppContext) {
    this.entityMessageBrokerTestUseCases = new EntityMessageBrokerTestUseCases(
      context
    );
  }

  async publishMessage({ body }: IControllerData<IMessageBrokerMessages>) {
    try {
      const response =
        await this.entityMessageBrokerTestUseCases.publishMessage(body);

      return response;
    } catch (error) {
      return error;
    }
  }
}
