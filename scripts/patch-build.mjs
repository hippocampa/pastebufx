/**
 * Post-build patch for @solidjs/start@2.0.0-alpha.2 + nitropack h3 v1/v2 mismatch.
 *
 * Bug: virtual/entry.mjs contains h3 v2's fromWebHandler which passes event.req
 * (a Node IncomingMessage with url="/") to the h3 v2 router which needs a full
 * Request with an absolute URL. Fixes: https://github.com/solidjs/solid-start/issues/2124
 */

import { readFileSync, writeFileSync } from "node:fs";

const file = ".output/server/chunks/virtual/entry.mjs";

let content;
try {
  content = readFileSync(file, "utf8");
} catch (e) {
  console.error("[patch-build] Could not read entry.mjs:", e.message);
  process.exit(1);
}

const pattern =
  /function fromWebHandler\(handler\)\s*\{\s*return function _webHandler\(event\)\s*\{\s*return handler\(event\.req,\s*event\.context\);\s*\};\s*\}/;

if (!pattern.test(content)) {
  console.log(
    "[patch-build] fromWebHandler pattern not found or already patched — skipping"
  );
  process.exit(0);
}

const patched = `function fromWebHandler(handler) {
  return function _webHandler(event) {
    const nodeReq = (event.node && event.node.req) || event.req;
    const host = (nodeReq.headers && nodeReq.headers.host) || "localhost";
    const proto = (nodeReq.socket && nodeReq.socket.encrypted) ? "https" : "http";
    const hasBody = nodeReq.method !== "GET" && nodeReq.method !== "HEAD";
    const body = hasBody
      ? new ReadableStream({
          start(controller) {
            nodeReq.on("data", (chunk) => controller.enqueue(chunk));
            nodeReq.on("end", () => controller.close());
            nodeReq.on("error", (e) => controller.error(e));
          },
        })
      : undefined;
    const reqInit = { method: nodeReq.method || "GET", headers: nodeReq.headers, body };
    if (body) reqInit.duplex = "half";
    const req = new Request(proto + "://" + host + (nodeReq.url || "/"), reqInit);
    return handler(req, event.context);
  };
}`;

content = content.replace(pattern, patched);
writeFileSync(file, content);
console.log("[patch-build] fromWebHandler patched successfully");
