"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

export function useQuoteSent() {
  return useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("sent") === "1",
    () => false,
  );
}

export default function QuoteConfirmation() {
  const sent = useQuoteSent();
  return (
    <div role="status">
      {sent && <p>Message sent. Thanks for sharing your project details with Cinci360.</p>}
    </div>
  );
}
