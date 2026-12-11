import { afterEach, expect, test } from "bun:test";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
if (!GlobalRegistrator.isRegistered) GlobalRegistrator.register();

import { cleanup, render, within } from "@testing-library/react";
import { ValuePropCarousel } from "./value-prop-carousel";

afterEach(() => cleanup());

const LABELS = [
  "NFT ownership",
  "Privacy by design",
  "Self custody",
  "Worldwide protection",
  "Asset provenance",
  "Censorship resistant",
  "Permissionless creation",
  "Free to mint",
  "Creator rewards",
  "Global markets",
  "Immutable contracts",
  "Sponsored transactions",
  "Remix",
  "Limited Edition NFTs",
  "Creator's Fund",
  "Creator Launchpad",
  "NFT Marketplace",
];

test("renders all 17 value props in order in the primary track", () => {
  const { getByTestId } = render(<ValuePropCarousel />);
  const primary = getByTestId("value-prop-track-primary");
  const shown = Array.from(primary.querySelectorAll("span")).map((span) => span.textContent);
  expect(shown).toEqual(LABELS);
});

test("duplicates the track for a seamless loop", () => {
  const { getAllByText } = render(<ValuePropCarousel />);
  expect(getAllByText("NFT ownership")).toHaveLength(2);
});

test("marks the duplicate track aria-hidden so screen readers don't double-announce it", () => {
  const { container } = render(<ValuePropCarousel />);

  const hidden = container.querySelector('div[aria-hidden="true"]');
  expect(hidden).toBeTruthy();
  expect(within(hidden as HTMLElement).getByText("NFT ownership")).toBeTruthy();
});
