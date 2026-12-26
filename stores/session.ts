import { createStore } from "@/stores/create-store";

/** Demo session only. Real authentication needs a server-set, HTTP-only cookie. */
export type Session = {
  mobile: string;
  name: string;
  verified: boolean;
  /** Time when the current code expires and resending is allowed. */
  codeExpiresAt: number;
};

const store = createStore<Session | null>("iphoniyaa.session", null, (value) => {
  const session = value as Session | null;
  return Boolean(session && typeof session.mobile === "string");
});

export const useSession = store.useStore;
export const saveSession = store.set;
