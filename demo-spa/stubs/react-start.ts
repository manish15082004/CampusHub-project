/* eslint-disable @typescript-eslint/no-explicit-any */
// The standalone demo has no server, so TanStack Start's server helpers become harmless no-ops.
const chain: any = new Proxy(function () {}, {
  get: (_t, key) => (key === "handler" ? () => () => { throw new Error("Server functions are not available in the standalone demo"); } : () => chain),
  apply: () => chain,
});
export const createServerFn = () => chain;
export const createMiddleware = () => chain;
export const createStart = () => chain;
export const createCsrfMiddleware = () => chain;
export const useServerFn = (fn: any) => fn;
export const getRequest = () => undefined;
