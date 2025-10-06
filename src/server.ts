import cors from "cors";
import express, { Application, NextFunction, Request, Response } from "express";
import http from "http";
import morgan from "morgan";
import { api } from "./api/api";
import { IAppContext } from "./contexts/shared/domain/app-context/app-context.interface";
import { IMessageBrokerSubscriberService } from "./contexts/shared/domain/services/message-broker/interfaces/message-broker-subscriber-service.interface";
import { AppContext } from "./contexts/shared/infraestructure/config/app-context/app-context";
import { ExternalSocketProviderService } from "./contexts/shared/infraestructure/external-services/price-provider/price-provider.service";
import {
  HttpCode,
  statusResponse,
} from "./contexts/shared/infraestructure/lib/http-status-codes";
import { MessageBrokerSubscriberService } from "./contexts/shared/infraestructure/services/message-broker/redis-pub-sub/subscriber.service";
import { SocketGatewayConnection } from "./contexts/shared/infraestructure/services/websockets/connection";

class Server {
  private readonly api: Application;
  public readonly messageBroker: IMessageBrokerSubscriberService;
  public readonly server: http.Server;
  public readonly app: Application;
  public readonly socketGateway: SocketGatewayConnection;
  public readonly priceProviderService: ExternalSocketProviderService;

  constructor(private readonly context: IAppContext) {
    this.app = express();
    this.server = http.createServer(this.app);
    this.socketGateway = new SocketGatewayConnection(this.server, this.context);
    this.messageBroker = new MessageBrokerSubscriberService(this.context);
    this.api = api(this.context);

    this.priceProviderService = ExternalSocketProviderService.getInstance(
      this.context
    );
    this.priceProviderService.on("data", (payload) => {
      this.context.services.marketDataEmitterService.handleTestEventUpdate(
        payload.code,
        payload
      );
    });

    this.buildHttpServer();
  }

  buildHttpServer() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    this.app.use(cors({ origin: "*" }));
    this.app.use(morgan("dev"));

    this.app.use("/v1", this.api);

    this.app.use((_req: Request, res: Response) => {
      res.status(HttpCode.NOT_FOUND).json({
        success: false,
        kindMessage: statusResponse.NOT_FOUND,
      });
    });

    this.app.use(
      (err: any, _req: Request, res: Response, _next: NextFunction) => {
        Object.defineProperty(err, "message", {
          enumerable: true,
        });

        res.json(err);
      }
    );
  }
}

export const server = () => new Server(new AppContext());
