"use client";

import { PortfolioLicensingPage } from "@medialane/ui";
import { ApproveMintDialog } from "@/components/portfolio/approve-mint-dialog";

export default function Page() {
  return <PortfolioLicensingPage ApproveDialog={ApproveMintDialog} />;
}
