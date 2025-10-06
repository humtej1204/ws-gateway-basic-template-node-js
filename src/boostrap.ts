import { messageBrokerConnection } from "./contexts/shared/infraestructure/services/message-broker/redis-pub-sub/conection";
import { appConsole } from "./contexts/shared/infraestructure/utils/app-console";
import { server } from "./server";

export async function bootstrap() {
  try {
    await messageBrokerConnection.connect();

    const serverInstance = server();
    await serverInstance.socketGateway.start();
    return serverInstance.server;
  } catch (err) {
    appConsole.error("Error during bootstrap:", err);
    process.exit(1);
  }
}
