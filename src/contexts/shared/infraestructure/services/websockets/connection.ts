import WebSocket, { WebSocketServer } from "ws";
import { Server as HttpServer, IncomingMessage } from "http";
import { IAppContext } from "../../../domain/app-context/app-context.interface";
import { ExtendedClient } from "../../../domain/services/websocket/extended-client.interface";
import { SocketMessageHandler } from "./message-handler";
import { appConsole } from "../../utils/app-console";
import { IWebSocketMessage } from "../../../domain/services/websocket/message.interface";
import { ChannelManager } from "./channel-manager";

export class SocketGatewayConnection {
  private readonly wsServer: WebSocketServer;
  private readonly socketMessageHandler: SocketMessageHandler;
  private readonly channelManager: ChannelManager;

  constructor(
    private readonly httpServer: HttpServer,
    private readonly appContext: IAppContext
  ) {
    this.wsServer = new WebSocketServer({ server: this.httpServer });
    this.channelManager = new ChannelManager();
    this.socketMessageHandler = new SocketMessageHandler(
      this.appContext,
      this.channelManager
    );

    this.appContext.services.webSocketEmitterService.setChannelManager(
      this.channelManager
    );
    this.appContext.services.marketDataEmitterService.setChannelManager(
      this.channelManager
    );
  }

  public async start() {
    this.wsServer.on("connection", (ws, request) => {
      const client = ws as ExtendedClient;

      this.attachClientMetadata(client, request);

      client.on("message", (raw) => this.handleClientMessage(client, raw));
      client.on("pong", () => this.handleClientPong(client));
      client.on("close", () => this.handleClientClose(client));
      client.on("error", (err: Error) => this.handleClientError(client, err));
    });

    appConsole.log("[SocketGatewayService] WebSocket ready");
  }

  public stop() {
    this.wsServer.close();
  }

  private attachClientMetadata(
    client: ExtendedClient,
    request: IncomingMessage
  ): void {
    const userAgent = request.headers["user-agent"] || "Desconocido";
    const seChUaPlatform =
      request.headers["sec-ch-ua-platform"] || "Desconocido";
    const secChUa = request.headers["sec-ch-ua"] || "Desconocido";
    const secChUaMobile =
      request.headers["sec-ch-ua-mobile"] === "?1" ? "mobile" : "web";

    client.userAgent = userAgent;
    client.seChUaPlatform = seChUaPlatform;
    client.secChUa = secChUa;
    client.secChUaMobile = secChUaMobile;
  }

  private async handleClientMessage(
    client: ExtendedClient,
    raw: WebSocket.RawData
  ): Promise<void> {
    try {
      client.__lastActivityAt = Date.now();

      const message = JSON.parse(raw.toString()) as IWebSocketMessage;

      await this.socketMessageHandler.handle(client, message);
    } catch (error) {
      appConsole.error("[Socket] Error al procesar mensaje:", error);
    }
  }

  private handleClientPong(client: ExtendedClient) {
    client.__isAlive = true;
    client.__lastActivityAt = Date.now();
  }

  private handleClientClose(client: ExtendedClient): void {
    this.channelManager.unsubscribeAll(client);
    appConsole.log(
      `[Socket] Cliente desconectado: ${client.user_id ?? "[ANON]"} (${
        this.channelManager.getClientChannels(client).length
      } canales limpios)`
    );
  }

  private handleClientError(client: ExtendedClient, err: Error): void {
    appConsole.error(
      `[Socket] Error en cliente ${client.user_id ?? "[ANON]"}:`,
      err
    );
  }
}
