"use client";

import { useState } from "react";

export default function CopyMcpUrl({ url }: { url: string }) {
  const [message, setMessage] = useState("");

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Server URL copied.");
    } catch {
      setMessage("Select and copy the server URL below.");
    }
  }

  return <>
    <button type="button" className="bi-button bi-copy-button" onClick={copyUrl}>Copy Server URL</button>
    <span className="bi-copy-feedback" role="status">{message}</span>
  </>;
}
