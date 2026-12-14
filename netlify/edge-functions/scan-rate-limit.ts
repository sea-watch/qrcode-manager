// Rate-limits the public scan endpoints. Every scan writes a visit blob, so
// without a limit anyone could script requests to grow storage and inflate
// visit counts. The function itself does nothing; Netlify enforces `rateLimit`
// before it runs and answers 429 once a client exceeds the window.
//
// Shared IPs (event Wi-Fi, carrier-grade NAT) are why the limit is generous.

type EdgeContext = { next: () => Promise<Response> };

export default async (_request: Request, context: EdgeContext) => context.next();

export const config = {
  path: ["/q/*", "/r/*"],
  rateLimit: {
    windowLimit: 120,
    windowSize: 60,
    aggregateBy: ["ip", "domain"]
  }
};
