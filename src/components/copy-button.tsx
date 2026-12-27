"use client";

import { useEffect, useState } from "react";

const labels = { ready: "Copy", copied: "Copied", failed: "Can't copy" } as const;

export function CopyButton({ value, name }: { value: string; name: string }) {
  const [state, setState] = useState<keyof typeof labels>("ready");

  useEffect(() => {
    if (state === "ready") return;
    const timer = setTimeout(() => setState("ready"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <>
      <button type="button" onClick={copy} data-state={state} className="copy-button">
        {labels[state]}
        <span className="sr-only"> {name}</span>
      </button>
      <span role="status" className="sr-only">
        {state === "ready" ? "" : `${labels[state]} ${name}`}
      </span>
    </>
  );
}
