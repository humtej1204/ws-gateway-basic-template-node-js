import { IEnvApp } from "./env-application.interface";

export interface IEnvDB {
  mongo: Pick<IEnvDBConfig, "host" | "name">;
  mysql: {
    read: Pick<IEnvDBConfig, "host" | "user" | "port" | "pass" | "name"> & {
      pool: TDBPool;
    };
    write: Pick<IEnvDBConfig, "host" | "user" | "port" | "pass" | "name"> & {
      pool: TDBPool;
    };
  };
}

export interface IEnvDBConfig {
  name: string;
  host: string;
  user: string;
  port: number;
  db: number;
  pass: string;
  pool: TDBPool;
}

export type TDBPool = {
  min: number;
  max: number;
};

interface EnvExternalServicesConfiguration {
  host?: string;
  apiKey?: string;
}

interface IEnvServices {
  messageBroker: IEnvMessageBrokerService;
}

interface IEnvMessageBrokerService {
  redisPubSub?: IEnvRedisPubSubService;
}

interface IEnvRedisPubSubService {
  host: string;
}

interface IEnvOthers {
  [key: string]: any;
}

export interface IEnvironments {
  stage: string;
  app: IEnvApp;
  services: IEnvServices;
  externalServices: Record<string, EnvExternalServicesConfiguration>;
  others: IEnvOthers;
}
