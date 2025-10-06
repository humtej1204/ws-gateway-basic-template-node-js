import { createClient, RedisClientType } from "redis";
import { errorHandler } from "../../../../domain/error/error-handler";
import { env } from "../../../config/environments";
import { appConsole } from "../../../utils/app-console";

class MessageBrokerConnection {
  public readonly subscriberClient: RedisClientType;
  public readonly publisherClient: RedisClientType;

  constructor(config: { url: string }) {
    this.subscriberClient = createClient({ url: config.url });
    this.publisherClient = createClient({ url: config.url });
    this.subscriberClient.on("error", (err) => {
      appConsole.error("Redis subscriber error:", err);
    });
    this.publisherClient.on("error", (err) => {
      appConsole.error("Redis publisher error:", err);
    });
  }

  async connect(): Promise<void> {
    try {
      await Promise.all([
        this.subscriberClient.connect(),
        this.publisherClient.connect(),
      ]);
      appConsole.log("Redis client connected successfully");
    } catch (error: any) {
      appConsole.error(error);
      throw errorHandler(error);
    }
  }
}

export const messageBrokerConnection = new MessageBrokerConnection({
  url: env.services.messageBroker.redisPubSub?.host ?? "",
});
