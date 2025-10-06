import WebSocket from "ws";
import EventEmitter from "events";
import { appConsole } from "../../utils/app-console";
import { IAppContext } from "../../../domain/app-context/app-context.interface";
import { env } from "../../config/environments";

export class ExternalSocketProviderService extends EventEmitter {
  private static instance: ExternalSocketProviderService;
  private socket!: WebSocket;
  private readonly reconnectInterval: number;

  constructor(private readonly appContext: IAppContext) {
    super();
    void this.appContext;
    this.reconnectInterval = 10 * 1000;

    this.connect();
  }

  public static getInstance(
    appContext?: IAppContext
  ): ExternalSocketProviderService {
    if (ExternalSocketProviderService.instance)
      return ExternalSocketProviderService.instance;

    if (!appContext)
      throw new Error(
        "[PriceProviderService] appContext is required on first initialization"
      );

    ExternalSocketProviderService.instance = new ExternalSocketProviderService(
      appContext
    );
    return ExternalSocketProviderService.instance;
  }

  async connect(): Promise<void> {
    try {
      this.socket = new WebSocket(env.externalServices.priceProvider.host!);

      this.socket.on("close", this.reconnect.bind(this));
      this.socket.on("message", this.incoming.bind(this));
      this.socket.on("error", (error) => {
        appConsole.error("[ExternalSocket] Connection error:", error);
      });
    } catch (error) {
      appConsole.error("[ExternalSocket] Unexpected error on connect:", error);
    }
  }

  private reconnect(): void {
    appConsole.log("[ExternalSocket]: Socket closed, reconnecting...");

    const interval = setInterval(() => {
      this.connect();
      this.socket?.once("open", () => clearInterval(interval));
    }, this.reconnectInterval);
  }

  public close(): void {
    this.socket?.close();
  }

  private incoming(data: WebSocket.RawData): void {
    try {
      const stringData = data.toString("utf-8");

      if (stringData === "Connected" || stringData === "pong") {
        appConsole.log(`[ExternalSocket]: ${stringData}`);
        return;
      }

      const parsed = JSON.parse(stringData);

      this.emit("data", parsed);
    } catch (error) {
      appConsole.error(
        "[ExternalSocket] Error processing incoming message:",
        error
      );
    }
  }
}
