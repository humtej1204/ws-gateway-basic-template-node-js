import { ExtendedClient } from "../../../domain/services/websocket/extended-client.interface";
import { appConsole } from "../../utils/app-console";

export type ChannelName = string;

export class ChannelManager {
  private subscriptions = new Map<ChannelName, Set<ExtendedClient>>();
  private clientIndex = new WeakMap<ExtendedClient, Set<ChannelName>>();

  subscribe(client: ExtendedClient, channel: ChannelName): boolean {
    if (!client || !channel) return false;

    let set = this.subscriptions.get(channel);
    if (!set) {
      set = new Set();
      this.subscriptions.set(channel, set);
    }
    set.add(client);

    let chans = this.clientIndex.get(client);
    if (!chans) {
      chans = new Set();
      this.clientIndex.set(client, chans);
    }
    chans.add(channel);

    return true;
  }

  unsubscribe(client: ExtendedClient, channel: ChannelName): boolean {
    if (!client || !channel) return false;

    const set = this.subscriptions.get(channel);
    if (set) {
      set.delete(client);
      if (set.size === 0) this.subscriptions.delete(channel);
    }

    const chans = this.clientIndex.get(client);
    if (chans) chans.delete(channel);

    return true;
  }

  unsubscribeAll(client: ExtendedClient): void {
    const chans = this.clientIndex.get(client);
    if (!chans) return;
    for (const ch of chans) {
      const set = this.subscriptions.get(ch);
      if (set) {
        set.delete(client);
        if (set.size === 0) this.subscriptions.delete(ch);
      }
    }
    this.clientIndex.delete(client);
  }

  publish(channel: ChannelName, payload: unknown): number {
    const set = this.subscriptions.get(channel);
    if (!set || set.size === 0) return 0;

    const data =
      typeof payload === "string" ? payload : JSON.stringify(payload);
    let count = 0;

    set.forEach((c) => {
      if (c.readyState === c.OPEN) {
        try {
          c.send(data);
          count++;
        } catch (error) {
          appConsole.error("[Channel Manager - Publish]", error);
        }
      }
    });

    return count;
  }

  getSubscribers(channel: ChannelName): ReadonlyArray<ExtendedClient> {
    const set = this.subscriptions.get(channel);
    return set ? Array.from(set) : [];
  }

  getClientChannels(client: ExtendedClient): ReadonlyArray<ChannelName> {
    const chans = this.clientIndex.get(client);
    return chans ? Array.from(chans) : [];
  }

  count(channel: ChannelName): number {
    return this.subscriptions.get(channel)?.size ?? 0;
  }
}
