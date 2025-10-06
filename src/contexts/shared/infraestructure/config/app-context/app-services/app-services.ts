import { IAppServices } from "../../../../domain/app-context/app-services/app-services.interface";
import { IMessageBrokerPublisherService } from "../../../../domain/services/message-broker/interfaces/message-broker-publisher-service.interface";
import { IWebSocketEmitterService } from "../../../../domain/services/websocket/websocket-emitter-service.interface";
import { MessageBrokerPublisherService } from "../../../services/message-broker/redis-pub-sub/publisher.service";
import { WebSocketEmitterService } from "../../../services/websockets/emitter-service";
import { ExternalDataEmitterService } from "../../../services/websockets/market-data-emiter";

export class AppServices implements IAppServices {
  messageBrokerPublisher: IMessageBrokerPublisherService;
  webSocketEmitterService: IWebSocketEmitterService;
  marketDataEmitterService: ExternalDataEmitterService;

  constructor() {
    this.messageBrokerPublisher = new MessageBrokerPublisherService();
    this.webSocketEmitterService = new WebSocketEmitterService();
    this.marketDataEmitterService = new ExternalDataEmitterService();
  }
}
