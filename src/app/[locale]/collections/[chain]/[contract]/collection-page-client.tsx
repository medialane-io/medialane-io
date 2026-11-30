"use client";

import { useParams } from "next/navigation";
import { CollectionPage, type CollectionPageSlots } from "@medialane/ui";
import { CollectionServiceAction } from "@/components/services/collection-service-action";


const SLOTS: CollectionPageSlots = {
  ServiceAction: CollectionServiceAction,
};

export default function CollectionPageClient() {
  const { contract } = useParams<{ contract: string }>();
  return <CollectionPage contract={contract} slots={SLOTS} />;
}
