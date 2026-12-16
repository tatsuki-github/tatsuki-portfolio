# tatsuki-portfolio 設計書（転職特化型エンジニアポートフォリオ）

## 1. 目的とターゲット
- **目的**: 2027年4月入社・熊本県玉名市拠点の完全フルリモート（フルフレックス制または裁量労働制／平日16:00〜19:00のうち2時間程度中抜け、7:00〜16:00中心＋空き時間・19:00以降等で実働8時間確保）での正社員転職において、書類通過率・一次面談での技術評価を最大化する。
- **ターゲット読者**: 採用担当者、VPoE、テックリード、エンジニアリングマネージャー。
- **ゴール**: サイトを開いて **30秒以内** に以下の3点が伝わる状態を作る。
  1. **実務のやり切り力**: 法人向け生成AI SaaS「ナレコムAI Chatbot」（約300ユーザー規模）の立ち上げ〜Graph RAG・マルチモーダルRAG・Entra ID/SAML認証認可・月次自動請求・監視一次対応自動化まで一貫推進（Backlog全体 328/338件完了、Chatbot 304/305件完了）。
  2. **自走力とAIエージェント・IaC実装力**: GCP + Terraform による自律型 GitHub Issue 修正 CI/CD、Astro + EmDash + Cloudflare への無停止CMS移行 & OAuth 2.0 (PKCE) Remote MCP基盤、カスタムMCPサーバー（`garmin-mcp` 19ツール等）、リアルタイム駅伝計測アプリ（Supabase Realtime / Stripe）。
  3. **継続発信とクラウド基盤力**: Qiita 59記事+（570 Contributions / 最多238いいね）、AWS ML Specialty・Azure Solutions Architect Expert・Azure Administrator Associate の3資格（＋英検2級）。

---

## 2. 情報設計（1ページ完結型アーキテクチャ）
採用担当者が迷わずスクロールだけで全体像を把握できるよう、単一ページに以下のセクションを配置する。

1. **Hero（ファーストビュー）**
   - 肩書き: `Full-Stack & AI Application Engineer`
   - 1行キャッチコピー（AI駆動開発の実装スピード × 認証・課金・非同期基盤の堅牢さ）
   - 主要CTA: GitHub / Qiita / 希望稼働条件へのアンカー
   - 定量KPIバッジ（実務Backlog完了数 / Qiita実績 / 有効保有資格数）
2. **Projects & Experience（実務と個人開発を明確に分離）**
   - **実務プロジェクト（Work Experience）**: ナレコムAI Chatbot開発 / Graph RAG・マルチモーダル検索基盤 / マルチテナント認証認可・月次自動請求・クラウド監視自動化
   - **個人開発・AI基盤（Personal / OSS）**: 自律型Issue修正CI/CD（GCP + Terraform + Claude Code） / CMS刷新＆OAuth 2.0 Remote MCP基盤 / Garmin & 陸上リザルトMCP / リアルタイム駅伝タイム計測アプリ
3. **Engineering Philosophy（開発スタンス）**
   - 課題起点のAI実装 / AI駆動開発 × 堅牢な仕組み化 / 協業による技術深化と事業貢献
4. **Technical Writing（Qiita 技術アウトプット）**
   - Qiita API v2 からビルド時・ISRで最新記事・人気記事（いいね順）を自動取得
   - API制限やネットワーク障害時はビルドを落とさず、静的ピックアップ記事へフォールバック
5. **Skills & Certifications（技術スタック・保有資格）**
   - フロントエンド・言語 / 生成AI・バックエンド / クラウド・DB・テストCI
   - クラウド・AI資格（2026年12月13日失効のAzure AI Engineer Associateは除外し、有効な3資格＋英検2級を正確に表示）
6. **Work Style & Availability（働き方・稼働条件）**
   - 2027年4月1日入社希望 / 熊本県玉名市在住（完全フルリモート希望）
   - フルフレックス制（コアタイム16時まで）または裁量労働制、平日16:00〜19:00中抜けと実働8時間確保・非同期共有スタイルを明記

---

## 3. 技術設計（サイト自体もコード品質の証明にする）
- **Framework**: Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling**: Tailwind CSS v4（クリーンなライト基調：Slate + Blue / Emerald）
- **Validation**: Zod による外部 API（Qiita API）レスポンスの境界検証＋フォールバック保証
- **Performance / SEO**: 静的生成（SSG / ISR）による高速表示、OGP / メタデータ最適化
- **Testing & CI**: Vitest（`qiita.test.ts` によるAPI・フォールバック検証、`profile.test.ts` によるデータ整合性検証）＋ GitHub Actions（`lint`, `typecheck`, `test`, `build`）
