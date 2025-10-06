import { ChannelManager } from "./channel-manager";
import { Channels } from "./channels.config";

export class ExternalDataEmitterService {
  private channelManager?: ChannelManager;
  private lastTicks: Record<string, number> = {};

  public setChannelManager(manager: ChannelManager): void {
    this.channelManager = manager;
  }

  public handleTestEventUpdate(code: string, data: any): void {
    data.action = "test_event";
    this.lastTicks[code] = data.ask;

    this.channelManager?.publish(Channels.test_event(code), data);
  }

  public getLastTick(symbol: string): number | null {
    return this.lastTicks[symbol] ?? null;
  }
}
