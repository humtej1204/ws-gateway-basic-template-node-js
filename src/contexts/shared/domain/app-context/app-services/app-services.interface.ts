import { ExternalDataEmitterService } from "../../../infraestructure/services/websockets/market-data-emiter";
import { IMessageBrokerPublisherService } from "../../services/message-broker/interfaces/message-broker-publisher-service.interface";
import { IWebSocketEmitterService } from "../../services/websocket/websocket-emitter-service.interface";

export interface IAppServices {
  messageBrokerPublisher: IMessageBrokerPublisherService;
  webSocketEmitterService: IWebSocketEmitterService;
  marketDataEmitterService: ExternalDataEmitterService;
}
