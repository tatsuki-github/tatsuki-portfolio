# tatsuki-portfolio 設計書（転職特化型エンジニアポートフォリオ）

## 1. 目的とターゲット
- **目的**: 2027年4月入社・熊本拠点フルリモート（平日16:00〜19:00不可、8:00〜16:00＋19:00〜の柔軟稼働またはフルフレックス）での正社員転職において、書類通過率・一次面談での技術評価を最大化する。
- **ターゲット読者**: 採用担当者、VPoE、テックリード、エンジニアリングマネージャー。
- **ゴール**: サイトを開いて **30秒以内** に以下の3点が伝わる状態を作る。
  1. **実務のやり切り力**: 生成AI（RAGチャットボット）・保守自動化をリード（Backlog 328件完了、チャットボット関連 305件中304件完了）。
  2. **自走力と最新AI実装力**: カスタム MCP サーバー（`garmin-mcp` / Runner DB MCP）の実運用開発。
  3. **継続発信とクラウド基盤力**: Qiita 59記事（570 Contributions / 238いいね）、Azure・AWS 4資格。

---

## 2. 情報設計（1ページ完結型アーキテクチャ）
採用担当者が迷わずスクロールだけで全体像を把握できるよう、単一ページに以下のセクションを配置する。

1. **Hero（ファーストビュー）**
   - 肩書き: `AI Application & Cloud Engineer`
   - 1行キャッチコピー（生成AI・RAG × クラウド × TypeScript での価値提供）
   - 主要CTA: GitHub / Qiita / Projects へのアンカー
   - 定量KPIバッジ（実務完了数 / Qiita実績 / 保有資格数）
2. **Projects & Experience（実務・個人開発）**
   - **業務RAGチャットボット・保守自動化（R&D）**: 守秘義務に配慮しつつ抽象化した課題・解決策・定量成果（Backlog 328件完了 / チャットボット 304件完了）
   - **カスタム MCP サーバー開発**: `garmin-mcp` / Runner DB MCP（Cloudflare Workers 上で稼働する AI エージェント連携基盤）
3. **Technical Writing（Qiita 技術アウトプット）**
   - Qiita API v2 からビルド時に最新記事・人気記事（いいね順）を自動取得
   - API制限やネットワーク障害時はビルドを落とさず、厳選した静的ピックアップ記事へフォールバック
4. **Skills & Certifications（技術スタック・保有資格）**
   - 実務コア（TypeScript, Next.js, Python, Azure OpenAI, RAG / MCP）
   - クラウド・AI資格（AWS Certified Machine Learning - Specialty, Azure Solutions Architect Expert, Azure Administrator, Azure AI Engineer）
5. **Work Style & Availability（働き方・稼働条件）**
   - 2027年4月入社可能 / 熊本拠点フルリモート希望
   - 稼働時間帯（平日8:00〜16:00＋19:00〜20:00、またはフルフレックス）と非同期・ドキュメント駆動での開発スタイルを明記し、ミスマッチを防止

---

## 3. 技術設計（サイト自体もコード品質の証明にする）
- **Framework**: Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling**: Tailwind CSS v4（クリーンなライト基調：Slate + Blue）
- **Validation**: Zod による外部 API（Qiita API）レスポンスの境界検証＋フォールバック保証
- **Performance / SEO**: 静的生成（SSG / ISR）による高速表示、OGP / メタデータ最適化
- **Testing & CI**: Vitest（`qiita.ts` のバリデーション・フォールバック・ソート単体テスト）＋ GitHub Actions（`lint`, `typecheck`, `test`, `build`）
