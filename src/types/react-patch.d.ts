// Patch for packages still referencing React.ServerContext which was removed in React 19.
// This prevents "Property 'ServerContext' doesn't exist" TypeScript errors
// from older dependencies that haven't been updated for React 19 compatibility.
import 'react';

declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ServerContext<T> {}
}
