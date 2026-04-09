import * as Ably from 'ably';

// Get API Key and fallback to stop crashes when evaluating the module without a key
const serverKey = process.env.ABLY_API_KEY || "missing:key";
const clientKey = process.env.NEXT_PUBLIC_ABLY_API_KEY || "missing:key";

// Server (Rest) - used for publishing from the server
export const ablyServer = new Ably.Rest({
  key: serverKey,
});

// Client (Realtime) - used for subscriptions from the client (Legacy fallback)
export const ablyClient =
  typeof window !== "undefined"
    ? new Ably.Realtime({
        key: clientKey,
      })
    : null;
