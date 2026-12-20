import type { Env } from '../env'

/**
 * §4.6「支払いによる利用許可」（Q-34）。billing-hub の台帳に、このリソースの
 * 有効な権利があればサインインを許す。支払いの手段（Stripe・手作業の付与）は
 * billing-hub 側で決まり、こちらは知らない。
 */
export const ACCESS_RESOURCE = 'ai-koushi:access'

export async function hasPaidAccess(env: Env, email: string): Promise<boolean> {
  // バインディングが無い環境（billing-hub を動かしていないローカル開発など）では、
  // 許可リストだけで判定する
  if (!env.BILLING) return false
  try {
    const r = await env.BILLING.check({ email, resource: ACCESS_RESOURCE })
    return r.allowed
  } catch (e) {
    // billing-hub に届かない・拒否された場合は閉じる側に倒す（§4.6 許可リストと同じ方針）。
    // 許可リストに載っている利用者は影響を受けない
    console.error('billing-hub の確認に失敗しました', e)
    return false
  }
}
