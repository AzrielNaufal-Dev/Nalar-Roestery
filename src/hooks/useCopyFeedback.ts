import { useEffect, useRef, useState } from "react";

export function useCopyFeedback(resetMs = 1500) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const resetState = () => {
    setCopied(false);
    setFailed(false);
  };

  const copyText = async (text: string) => {
    resetState();
    let success = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    setCopied(success);
    setFailed(!success);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(resetState, resetMs);
    return success;
  };

  return { copied, failed, copyText };
}
