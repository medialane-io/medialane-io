import dynamic from "next/dynamic";

export const PurchaseDialog = dynamic(() => import("./purchase-dialog").then((m) => m.PurchaseDialog), { ssr: false });
export const OfferDialog = dynamic(() => import("./offer-dialog").then((m) => m.OfferDialog), { ssr: false });
export const ListingDialog = dynamic(() => import("./listing-dialog").then((m) => m.ListingDialog), { ssr: false });
export const TransferDialog = dynamic(() => import("./transfer-dialog").then((m) => m.TransferDialog), { ssr: false });
export const AcceptOfferDialog = dynamic(() => import("./accept-offer-dialog").then((m) => m.AcceptOfferDialog), { ssr: false });
export const CancelOrderDialog = dynamic(() => import("./cancel-order-dialog").then((m) => m.CancelOrderDialog), { ssr: false });
export const CounterOfferDialog = dynamic(() => import("./counter-offer-dialog").then((m) => m.CounterOfferDialog), { ssr: false });
