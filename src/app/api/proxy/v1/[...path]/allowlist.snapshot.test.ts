import { expect, test } from "bun:test";
import { ALLOW, CACHEABLE_GETS } from "./allowlist";

const sources = (list: RegExp[]) => list.map((re) => re.source).sort();

test("the proxy allows exactly these routes", () => {
  expect(Object.fromEntries(Object.entries(ALLOW).map(([method, list]) => [method, sources(list)]))).toEqual({
    "GET": [
      "^accounts$",
      "^activities$",
      "^activities\\/[^/]+$",
      "^auth\\/email\\/exists$",
      "^club\\/[^/]+\\/[^/]+$",
      "^club\\/[^/]+\\/[^/]+\\/member\\/[^/]+$",
      "^coins$",
      "^coins\\/[^/]+$",
      "^coins\\/[^/]+\\/guarantees$",
      "^coins\\/claims$",
      "^coins\\/prices$",
      "^collection-slug-claims\\/check\\/[^/]+$",
      "^collection-slug-claims\\/me$",
      "^collections$",
      "^collections\\/[^/]+$",
      "^collections\\/[^/]+\\/gated-content$",
      "^collections\\/[^/]+\\/profile$",
      "^collections\\/[^/]+\\/tokens$",
      "^creators\\/[^/]+\\/hidden$",
      "^creators\\/[^/]+\\/profile$",
      "^creators\\/by-username\\/[^/]+$",
      "^drops$",
      "^drops\\/[^/]+$",
      "^drops\\/[^/]+\\/mints$",
      "^drops\\/[^/]+\\/state$",
      "^intents\\/[^/]+$",
      "^metadata\\/(signed-url|resolve)$",
      "^orders$",
      "^orders\\/[^/]+$",
      "^orders\\/counter-offers$",
      "^orders\\/received\\/[^/]+$",
      "^orders\\/token\\/[^/]+\\/[^/]+$",
      "^orders\\/user\\/[^/]+$",
      "^pop\\/[^/]+\\/claim-info$",
      "^prices$",
      "^remix-offers$",
      "^remix-offers\\/[^/]+$",
      "^rewards$",
      "^rewards\\/[^/]+$",
      "^rewards\\/[^/]+\\/events$",
      "^rewards\\/batch$",
      "^rewards\\/config$",
      "^search$",
      "^sponsorship\\/licenses$",
      "^sponsorship\\/licenses\\/[^/]+$",
      "^sponsorship\\/offers$",
      "^sponsorship\\/offers\\/[^/]+$",
      "^sponsorship\\/offers\\/[^/]+\\/bids$",
      "^sponsorship\\/proposals$",
      "^sponsorship\\/proposals\\/[^/]+$",
      "^stats$",
      "^tickets\\/[^/]+\\/[^/]+$",
      "^tickets\\/[^/]+\\/count$",
      "^tokens$",
      "^tokens\\/[^/]+\\/[^/]+$",
      "^tokens\\/[^/]+\\/[^/]+\\/(history|comments|remixes)$",
      "^tokens\\/[^/]+\\/[^/]+\\/balances\\/[^/]+$",
      "^tokens\\/owned\\/[^/]+$",
      "^username-claims\\/check\\/[^/]+$",
      "^username-claims\\/me$",
      "^users\\/me$",
      "^users\\/me\\/wallet\\/recovery$",
      "^wallet-activity$"
    ],
    "POST": [
      "^auth\\/email\\/(request-code|verify-code|register-account|confirm)$",
      "^auth\\/siws\\/nonce$",
      "^coins\\/sync$",
      "^collection-slug-claims$",
      "^collections\\/(register|sync-tx)$",
      "^intents\\/[a-z-]+$",
      "^metadata\\/(upload|upload-file|upload-directory)$",
      "^paymaster\\/(invoke|deploy)\\/(build|execute)$",
      "^paymaster\\/invoke\\/cosign$",
      "^remix-offers(\\/(auto|self\\/confirm|[^/]+\\/(confirm|reject|extend)))?$",
      "^reports$",
      "^rpc$",
      "^swap\\/quote$",
      "^tx\\/sync$",
      "^username-claims$",
      "^users\\/me\\/(generate-wallet|email|wallet|wallet\\/key|wallet\\/recover-with-key)$",
      "^users\\/me\\/sign-out-other-devices$",
      "^users\\/me\\/support$",
      "^users\\/me\\/wallet\\/recovery(\\/complete)?$"
    ],
    "PATCH": [
      "^collections\\/[^/]+\\/profile$",
      "^creators\\/[^/]+\\/profile$",
      "^intents\\/[^/]+\\/(confirm|signature)$"
    ]
  });
});

test("these public reads are cached at the edge", () => {
  expect(CACHEABLE_GETS.map((re) => re.source)).toEqual(["^collections(\\/|$)", "^tokens(\\/|$)", "^coins(\\/|$)", "^activities(\\/|$)", "^rewards\\/config$", "^search(\\/|$)"]);
});
