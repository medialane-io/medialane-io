export type AfterEmailCheck = "send-code" | "register";
export type AfterRegister = "wallet-setup" | "send-code";

export const afterEmailCheck = (exists: boolean): AfterEmailCheck => (exists ? "send-code" : "register");

export const afterRegister = (outcome: "created" | "already-exists"): AfterRegister =>
  outcome === "created" ? "wallet-setup" : "send-code";
