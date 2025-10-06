import { Router } from "express";
import { RouterBase } from "../routes-config/routes-base";
import { EntityMessageBrokerTestController } from "../controllers/entity-message-broker-test.controller";
import { IAppContext } from "../../contexts/shared/domain/app-context/app-context.interface";

class EntityMessageBrokerTestRouter extends RouterBase<EntityMessageBrokerTestController> {
  constructor(readonly context: IAppContext) {
    super(EntityMessageBrokerTestController, context);
  }

  routes(): void {
    this.router
      .route("/")
      .post(this.controller.publishMessage.bind(this.controller));
  }
}

export const router = (context: IAppContext): Router =>
  new EntityMessageBrokerTestRouter(context).router;
