import {createContext, useContext, type ReactNode} from 'react';

// Hydrogen 2026-10 removed NonceProvider/useNonce from @shopify/hydrogen;
// the CSP nonce context is app code now (Shopify migration guide, Step 8).
const NonceContext = createContext<string | undefined>(undefined);

export function NonceProvider({
  value,
  children,
}: {
  value?: string;
  children: ReactNode;
}) {
  return (
    <NonceContext.Provider value={value}>{children}</NonceContext.Provider>
  );
}

export function useNonce(): string | undefined {
  return useContext(NonceContext);
}
