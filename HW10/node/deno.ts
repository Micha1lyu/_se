/** Local HTTP handler for the Studyflow task planner. */
import homepage from "./public/index.html" with { type: "text" };
import notFound from "./public/404.html" with { type: "text" };
import styles from "./public/style.css" with { type: "text" };
import app from "./public/app.js" with { type: "text" };
import model from "./public/model.js" with { type: "text" };
import headerRules from "./public/_headers" with { type: "text" };

const html = "text/html; charset=utf-8";
const js = "text/javascript; charset=utf-8";
const routes = new Map<string, [body: string, contentType: string]>([
  ["/", [homepage, html]],
  ["/index.html", [homepage, html]],
  ["/app.js", [app, js]],
  ["/model.js", [model, js]],
  ["/style.css", [styles, "text/css; charset=utf-8"]],
]);

const securityHeaders = Object.fromEntries(
  headerRules.split(/\r?\n/).filter((line) => /^\s+[^:]+:/.test(line)).map(
    (line) => {
      const separator = line.indexOf(":");
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
    },
  ),
);

/** Serve an HTTP request using the package's bundled Studyflow website. */
export function handleStudyflowRequest(request: Request): Response {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, {
      status: 405,
      headers: { ...securityHeaders, Allow: "GET, HEAD" },
    });
  }

  const asset = routes.get(new URL(request.url).pathname);
  const [body, contentType] = asset ?? [notFound, html];
  return new Response(request.method === "HEAD" ? null : body, {
    status: asset ? 200 : 404,
    headers: { ...securityHeaders, "Content-Type": contentType },
  });
}

if (import.meta.main) {
  const [value = "8787", ...args] = Deno.args;
  const port = Number(value);
  if (value === "--help" || value === "-h") {
    console.log("Usage: deno run --allow-net=127.0.0.1 <module> [port]");
  } else if (!/^\d+$/.test(value) || port < 1 || port > 65535 || args.length) {
    console.error("Choose a port from 1 to 65535.");
    Deno.exitCode = 1;
  } else {
    Deno.serve({ hostname: "127.0.0.1", port }, handleStudyflowRequest);
  }
}
