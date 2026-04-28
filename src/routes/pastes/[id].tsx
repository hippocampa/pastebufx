import { createAsync, useParams } from "@solidjs/router";
import { Show, Suspense, createSignal } from "solid-js";
import { getPasteById } from "~/server/action";

export default function PastePage() {
  const params = useParams();
  const paste = createAsync(() => getPasteById(params.id));
  const [copied, setCopied] = createSignal(false);
  const [shareMsg, setShareMsg] = createSignal("");

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const sharePaste = async (id: string) => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Paste ${id}`,
          text: "Check out this paste",
          url,
        });
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          // fallback copy
          await copyToClipboard(url);
          setShareMsg("Link copied to clipboard");
          setTimeout(() => setShareMsg(""), 2000);
        }
      }
    } else {
      await copyToClipboard(url);
      setShareMsg("Link copied to clipboard");
      setTimeout(() => setShareMsg(""), 2000);
    }
  };

  return (
    <main class="container mx-auto px-4 py-8">
      <Suspense fallback={<div class="text-center py-20">Loading...</div>}>
        <Show
          when={paste()}
          fallback={
            <div class="text-center py-20">Paste not found or expired</div>
          }
        >
          {(data) => (
            <div class="space-y-6">
              <div class="flex flex-wrap justify-between items-start gap-2 border-b border-base-300 pb-2">
                <div class="text-xs text-base-content/60">
                  {data().burnAfterRead && (
                    <span class="mr-3">🔥 Burn after read</span>
                  )}
                  {data().expiresAt ? (
                    <span>
                      Expires: {new Date(data().expiresAt).toLocaleDateString()}
                    </span>
                  ) : (
                    <span>Never expires</span>
                  )}
                  <span class="mx-2">•</span>
                  <span>
                    Created: {new Date(data().createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div class="flex gap-2 text-xs">
                  <button
                    onClick={() => copyToClipboard(data().content)}
                    class="btn btn-ghost btn-xs gap-1"
                  >
                    {copied() ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              <div class="font-mono text-sm whitespace-pre-wrap break-words">
                {data().content}
              </div>

              <Show when={shareMsg()}>
                <div class="text-xs text-center text-success">{shareMsg()}</div>
              </Show>

              {data().burnAfterRead && (
                <div class="text-xs text-warning/70 text-center">
                  This paste has been destroyed after reading.
                </div>
              )}
            </div>
          )}
        </Show>
      </Suspense>
    </main>
  );
}
