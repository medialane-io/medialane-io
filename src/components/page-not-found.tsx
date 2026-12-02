"use client";

import Link from "@medialane/ui/link";
import { Button } from "@medialane/ui/button";
import { Search, Home, Store } from "lucide-react";
import { useT } from "@medialane/ui/i18n";

export function PageNotFound() {
  const t = useT();
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="space-y-3">
        <p className="select-none text-8xl font-black leading-none text-muted-foreground/20">404</p>
        <h1 className="text-2xl font-bold">{t("Page not found")}</h1>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-2">
        <Button asChild className="w-full">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            {t("Start")}
          </Link>
        </Button>
        <Button variant="soft" asChild className="w-full border border-border">
          <Link href="/marketplace">
            <Store className="mr-2 h-4 w-4" />
            {t("Marketplace")}
          </Link>
        </Button>
        <Button variant="soft" asChild className="w-full border border-border">
          <Link href="/search">
            <Search className="mr-2 h-4 w-4" />
            {t("Search")}
          </Link>
        </Button>
      </div>
    </div>
  );
}
