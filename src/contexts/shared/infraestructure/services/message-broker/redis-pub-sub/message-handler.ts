import { IAppContext } from "../../../../domain/app-context/app-context.interface";
import { errorHandler } from "../../../../domain/error/error-handler";
import { IMessageBrokerMessages } from "../../../../domain/services/message-broker/interfaces/message-broker-message.interface";
import { MESSAGE_BROKER_CHANNELS } from "../../../../domain/services/message-broker/message-broker.enums";
import { IWebSocketEmitterService } from "../../../../domain/services/websocket/websocket-emitter-service.interface";

export class MessageHandler {
  private readonly webSocketEmitterService: IWebSocketEmitterService;

  constructor(private readonly appContext: IAppContext) {
    this.webSocketEmitterService =
      this.appContext.services.webSocketEmitterService;
  }

  async handler(msg: string) {
    const message = JSON.parse(msg) as IMessageBrokerMessages;

    const actions: Record<string, any> = {
      [`message_channel_test.message_code`]:
        this.execMessageChannelTestMessageCode.bind(this),
      [`${MESSAGE_BROKER_CHANNELS.messageChannelMsToSocketGateway}.new_login_session`]:
        this.execMessageChannelNewLoginSession.bind(this),
    };

    const action = actions[message.code];

    if (!action) return;

    await action(message.body);
  }

  async execMessageChannelTestMessageCode(body: any) {
    try {
      this.webSocketEmitterService.sendToClient(body.userId, {
        ...body,
        sendedBy: "sendToClient",
      });
      this.webSocketEmitterService.sendToReadOnlyChannel(body.code, {
        ...body,
        sendedBy: "sendToAll",
      });
      this.webSocketEmitterService.sendToGlobalChannel({
        ...body,
        sendedBy: "sendToAll",
      });
    } catch (error) {
      throw errorHandler(`${error}`);
    }
  }

  async execMessageChannelNewLoginSession(body: any) {
    try {
      this.webSocketEmitterService.sendToClient(body.userId, {
        data: body,
        action: "new_login_session",
        channel: body.userId,
        sendedBy: "sendToClient",
      });
    } catch (error) {
      throw errorHandler(error);
    }
  }
}
