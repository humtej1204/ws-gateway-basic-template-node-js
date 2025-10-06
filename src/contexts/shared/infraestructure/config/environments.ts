import { LANG } from "../../domain/services/lang.service";
import { IEnvironments } from "../interfaces/environments.interface";
import dotenv from "dotenv";

dotenv.config();

export const env: IEnvironments = {
  stage: String(process.env.STAGE),
  app: {
    name: process.env.APP_NAME!,
    port: Number(process.env.APP_PORT ?? 3000),
    defaultLang: process.env.APP_DEFAULT_LANG as LANG,
    apiKey: process.env.APP_API_KEY!,
  },
  services: {
    messageBroker: {
      redisPubSub: {
        host: String(process.env.REDIS_PUBSUB_HOST),
      },
    },
  },
  externalServices: {
    priceProvider: {
      host: String(process.env.EXTERNAL_PROVIDER_HOST),
    },
  },
  others: {},
};
