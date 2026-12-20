// billing-hub（決済と権利の管理の中央 Worker）の RPC の型。billing-hub の client/billing-api.ts の写し。
// 中身を変えるときは billing-hub 側を正とし、ここへ写し直す（§4.6、Q-34）。

/** until は期限（ミリ秒）。買い切りなら null */
export type CheckResult = { allowed: true; until: number | null } | { allowed: false };

export type EntitlementSummary = {
  resource: string;
  /** "permanent"（買い切り）か "subscription"（期限つき） */
  kind: "permanent" | "subscription";
  until: number | null;
};

export type OfferSummary = {
  id: string;
  name: string;
  /** 円 */
  amount: number;
  resource: string;
  /** 表示用の説明（「30 日間（1 回払い）」など） */
  description: string;
  /** "subscription" は定期支払い（PayPay は使えない） */
  mode: "payment" | "subscription";
};

export interface BillingApiContract {
  check(input: { email: string; resource: string }): Promise<CheckResult>;
  listEntitlements(input: { email: string }): Promise<EntitlementSummary[]>;
  listOffers(): Promise<OfferSummary[]>;
  /**
   * アプリ内の購入。返った url へ利用者をリダイレクトする。
   * 権利は Stripe の Webhook を受けたときに付く。successUrl に戻ってきたことは権利の根拠にならないので、戻ってきたら check で確かめる
   */
  createCheckout(input: { email: string; offerId: string; successUrl: string; cancelUrl: string }): Promise<{ url: string }>;
}
