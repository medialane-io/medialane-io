"use client";

import { useCollection, resolveTokenStandard, type TokenStandard } from "@medialane/ui";


export function useResolvedTokenStandard(
  contractAddress: string | null,
  tokenStandard?: string | null
): {
  tokenStandard: TokenStandard;
  collectionStandard: string | null | undefined;
  isResolving: boolean;
} {

  const needsFetch = tokenStandard == null;
  const { collection, isLoading } = useCollection(needsFetch ? contractAddress : null);
  return {
    tokenStandard: resolveTokenStandard(tokenStandard, collection?.standard),
    collectionStandard: collection?.standard,
    isResolving: needsFetch && isLoading,
  };
}
