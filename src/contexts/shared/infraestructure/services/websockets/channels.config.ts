export type ChannelType = "private" | "public" | "semipublic_readonly";

type ChannelRule = { pattern: RegExp; type: ChannelType };

export const CHANNEL_RULES: ChannelRule[] = [
  { pattern: /^user:[a-zA-Z0-9_-]+$/, type: "private" },

  { pattern: /^test_event:[A-Z0-9_]+$/, type: "semipublic_readonly" },
  { pattern: /^events:free_event$/, type: "public" },
];

export function resolveChannelType(channel: string): ChannelType | null {
  for (const r of CHANNEL_RULES) if (r.pattern.test(channel)) return r.type;
  return null;
}

export const Channels = {
  user: (id: string) => `user:${id}`,
  test_event: (code: string) => `test_event:${code}`,
  events: {
    free_event: "events:free_event",
  },
};
