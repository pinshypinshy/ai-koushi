import type { SessionUser } from './auth/session'
import type { CreateCourseParams } from './workflows/createCourse'
import type { BillingApiContract } from './billing/api'

/** wrangler.jsonc の vars / d1_databases と .dev.vars（本番は wrangler secret）に対応する */
export interface Env {
  DB: D1Database
  /** §7.4 講義作成ジョブ。wrangler.jsonc の workflows と対応する */
  COURSE_WORKFLOW: Workflow<CreateCourseParams>
  /**
   * §4.6 支払いによる利用許可（Q-34）。wrangler.jsonc の services と対応する。
   * billing-hub を動かしていないローカル開発では未定義になりうる
   */
  BILLING?: BillingApiContract

  // vars（秘密でない設定値）
  APP_ORIGIN: string
  /** §5.5「モデルIDは設定値として外出しする」 */
  MODEL_OUTLINE: string
  MODEL_QUIZ: string
  MODEL_LECTURE: string
  MODEL_ANSWER: string
  MODEL_SUMMARY: string

  // secrets（§8.3 SEC-1：クライアントへ送出しない）
  GOOGLE_CLIENT_ID: string
  GOOGLE_CLIENT_SECRET: string
  SESSION_SECRET: string
  GEMINI_API_KEY: string
}

export type AppEnv = {
  Bindings: Env
  Variables: {
    user: SessionUser
  }
}
