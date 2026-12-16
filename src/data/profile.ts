export interface ProjectItem {
  id: string;
  title: string;
  category: 'Work Experience' | 'Personal / OSS';
  period: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  techStack: string[];
  metrics?: string;
}

export interface PhilosophyItem {
  title: string;
  subtitle: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  provider: 'AWS' | 'Microsoft Azure' | '日本英語検定協会';
  validUntil: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Tatsuki Tsuchiyama',
  nameJa: '土山 竜輝',
  role: 'Full-Stack & AI Application Engineer',
  location: '熊本県玉名市（フルリモート希望）',
  headline: 'AI駆動開発の実装スピードと、認証・課金・非同期基盤の堅牢さを両立するエンジニア',
  subHeadline:
    'R&D戦略チームにて法人向け生成AI SaaS「ナレコムAI Chatbot」（約300ユーザー規模）の立ち上げからGraph RAG・マルチモーダル検索・マルチテナント認証認可・自動請求までを一貫して推進。個人ではGCP + Terraformによる自律型Issue修正CI/CDやOAuth 2.0対応Remote MCP基盤を本番運用しています。',
  links: {
    github: 'https://github.com/tatsuki-github',
    qiita: 'https://qiita.com/tatsuki-tsuchiyama',
  },
  stats: [
    {
      label: '実務課題完了数 (Backlog)',
      value: '328件',
      detail: '担当338件中（Chatbot 304 / 305件完了）',
    },
    {
      label: 'Qiita 技術記事',
      value: '59本+',
      detail: '570 Contributions / 最多238いいね',
    },
    {
      label: 'クラウド・AI資格',
      value: '3資格',
      detail: 'AWS ML / Azure Architect・Admin（＋英検2級）',
    },
  ],
  projects: [
    {
      id: 'saas-chatbot',
      title: '法人向け生成AI SaaS「ナレコムAI Chatbot」の設計・継続開発',
      category: 'Work Experience',
      period: '2024.07 - 現在',
      summary:
        '約300ユーザー規模の法人向け生成AI SaaSの立ち上げから本番運用・機能拡充までを主力メンバーとして一貫担当。チャットUI、複数LLM比較、社内文書RAG、簡易AIエージェントを提供。',
      challenge:
        'モデル固有の仕様差による出力途切れ、会話履歴増加に伴う初期表示遅延、AWSとAzureを跨ぐ運用の煩雑化、DAST診断に基づくセキュリティ強化が課題。',
      solution:
        'Claude 4系の通常／思考モード別のmax_tokens上限分離修正、会話履歴の段階読み込みによる高速化、AWS（Amplify/Cognito）からAzureへの基盤統合と自動障害通知・障害バナーを整備。',
      highlights: [
        'Backlog 305件の課題のうち304件を完遂し、法人顧客が安全に継続利用できる主力SaaSへ成長',
        'Azure OpenAI（Responses API移行）とAmazon Bedrock（Claude / Llama / Nova）のマルチモデル連携を実装',
        'SSEストリーミング、回答再生成と評価保持、Backlog連携問い合わせダッシュボードを一貫開発',
      ],
      techStack: [
        'TypeScript',
        'React',
        'Next.js',
        'Node.js',
        'Express',
        'Azure OpenAI',
        'Amazon Bedrock',
        'Azure',
      ],
      metrics: '担当課題 304 / 305件 完了',
    },
    {
      id: 'graph-multimodal-rag',
      title: 'Graph RAG・マルチモーダル検索基盤の設計・実装',
      category: 'Work Experience',
      period: '2025.07 - 現在',
      summary:
        'チャット履歴や社内文書を構造化・可視化するナレッジグラフ／Graph RAG基盤と、PDF内画像・PPTX図表を網羅するマルチモーダルRAG非同期取り込み基盤を構築。',
      challenge:
        '画像のみのスライドが検索から漏れる課題に加え、大量データからの関係性一括抽出によるホストタイムアウトや二重実行、有効化前のコスト予測困難性が課題。',
      solution:
        'Durable Functionsによる単一起動制御・ワークスペース単位の並列処理分割、「抽出・一時保存・料金計算」の責務分離、有効化前の「初回実行コスト自動試算」UIとQueue並列制御を実装。',
      highlights: [
        '長時間抽出によるタイムアウトを根本解消し、スループットと定期稼働の安定性を向上',
        '管理画面でのクラスタ図解表示、参照原本ダウンロード索引、グループ横断検索を実現',
        '抽出失敗時の代替処理、原本保持、監査ログ・利用料金記録まで異常系を含め整備',
      ],
      techStack: [
        'TypeScript',
        'Python',
        'Azure Durable Functions',
        'Queue / Blob Storage',
        'Cosmos DB',
        'FAISS',
        'Bedrock Nova',
      ],
      metrics: 'タイムアウト解消・横断検索確立',
    },
    {
      id: 'auth-billing-automation',
      title: 'マルチテナント認証認可・月次自動請求・クラウド監視自動化',
      category: 'Work Experience',
      period: '2023.04 - 現在',
      summary:
        'Entra External ID / SAML SSOによるマルチテナント認証認可、毎月3日の請求データ自動確定基盤、Playwright E2E、およびマルチクラウド監視一次対応自動化「自動監視保守プラン」を開発。',
      challenge:
        '複数企業が同居する環境での厳格なテナント境界防御、課金対象ユーザー定義のブレによる集計ズレ、24時間365日の監視一次対応における属人化と重複起票が課題。',
      solution:
        'CIAM Native Auth API移行とSAMLセッション再生成・RelayState検証・全APIでのテナントID必須化、Timer+Queue自動請求確定バッチ、Pythonによる静観ロジック・Backlog重複抑止を実装。',
      highlights: [
        '全バックエンドAPI窓口での許可操作定義とテナント境界防御により安全なマルチテナント運用を確立',
        '課金対象アクティブユーザー定義をシステム全体で統一し、経理向けCSV/Excel出力と自動確定を実現',
        'AWS・Azure・GCP監視メールの解析から正常/異常判定、通知、Backlog起票・可視化までを自動化',
      ],
      techStack: [
        'TypeScript',
        'Python',
        'Next.js',
        'Entra External ID',
        'SAML SSO',
        'Playwright',
        'Vitest',
        'Backlog API',
      ],
      metrics: '全体Backlog 328 / 338件 完了',
    },
    {
      id: 'autonomous-cicd',
      title: '自律型 GitHub Issue 修正・自己修復 CI/CD 基盤',
      category: 'Personal / OSS',
      period: '2026 - 現在',
      summary:
        '起票されたGitHub IssueをClaude Codeヘッドレス実行で毎時自動解析・修正し、PR作成から検証・本番反映までを行う自律型パイプラインをGCP＋Terraformで構築・運用。',
      challenge:
        'AIエージェントによる自律修正における二重実行、プロンプトインジェクション、機密ファイル改変や本番デグレードのリスク制御が必要。',
      solution:
        'Firestoreトランザクション排他ロック（TTL 15分）、Issue本文の隔離・サニタイズ、差分ガードによる機密パス変更禁止、本番スモークテスト失敗時の自動Revert PRを実装。',
      highlights: [
        'Cloud Scheduler / Cloud Run Jobs / Secret Manager / Cloud Monitoring を Terraform でコード化',
        '試行回数上限時の自動ラベル付与や変更規模制限により安全な自律修正を実現',
        '計画・実装・IaC・セキュリティ境界設計まで単独で完遂し本番稼働中',
      ],
      techStack: [
        'Claude Code',
        'Terraform',
        'Cloud Run Jobs',
        'Cloud Scheduler',
        'Firestore',
        'Secret Manager',
        'GitHub Actions',
      ],
      metrics: 'GCP + Terraform 本番稼働中',
    },
    {
      id: 'garmin-athletics-mcp',
      title: 'Garmin Connect & 陸上リザルト カスタム MCP サーバー群',
      category: 'Personal / OSS',
      period: '2025 - 現在',
      summary:
        'Model Context Protocol (MCP) を用いて、ウェアラブル端末のトレーニング履歴・睡眠・HRV・Body Batteryや陸上競技リザルトデータをAIエージェントから直接分析できるMCPサーバー群を構築。',
      challenge:
        '複数エンドポイントに分散した生データをそのまま渡すと、AIエージェントのコンテキスト消費や誤解釈が発生しやすい。',
      solution:
        'Cloudflare Workers上に用途別19ツールを型安全に整理し、入出力スキーマを明確化してLLMが扱いやすい粒度に統合。',
      highlights: [
        'リモートMCPサーバーとして常時稼働させ、日常のランニング分析・指導ワークフローに統合',
        '入出力スキーマを明確化し、AIによるツール呼び出しの安定性を担保',
        '地域の駅伝・陸上競技指導におけるデータ活用基盤として実運用中',
      ],
      techStack: ['TypeScript', 'MCP', 'Cloudflare Workers', 'Zod', 'REST API'],
      metrics: '実運用中・19ツール提供',
    },
    {
      id: 'ekiden-gap',
      title: 'リアルタイム駅伝・陸上タイム計測 Web アプリ',
      category: 'Personal / OSS',
      period: '2026 - 現在',
      summary:
        '複数観測者による同時計測・リアルタイムタイム差共有、動画取り込み、Stripe決済連携を備えた陸上競技・駅伝指導向けWebアプリケーション。',
      challenge:
        '指導現場の通信切断時における未送信記録の消失や、複数端末での二重登録・取り消し時のデータ競合。',
      solution:
        'Supabase Realtimeによる差秒同期に加え、未送信記録保持・オフライン再接続時同期・作成処理の冪等性とVitest / Playwright自動テストを実装。',
      highlights: [
        '業務外領域でユーザー課題を特定し、設計・決済（Stripe）・テスト・運用まで単独で0→1開発',
        '複数観測者の識別とRealtime同期により現場でのタイム差共有を効率化',
        '単体・E2Eテストを整備し継続的な機能改善に耐える品質を担保',
      ],
      techStack: [
        'Next.js',
        'React',
        'TypeScript',
        'Supabase Realtime',
        'PostgreSQL',
        'Stripe',
        'Playwright',
      ],
      metrics: '実サービス運用・E2Eテスト完備',
    },
    {
      id: 'emdash-remote-mcp',
      title: 'CMS刷新＆OAuth 2.0対応 Remote MCP 基盤',
      category: 'Personal / OSS',
      period: '2026 - 現在',
      summary:
        'ランニング情報サイト「福岡ランナーズ基地」をAstro＋EmDash＋Cloudflare構成へ無停止移行し、AIエージェントから安全に記事作成・公開できるRemote MCP基盤を構築。',
      challenge:
        '既存96記事・固定9ページ・画像等302点の欠損なき移行と、外部AIエージェントからの安全な認証および同時編集競合の防止。',
      solution:
        '本文・メタデータ・画像ハッシュ自動照合スクリプトによる完全移行と、PKCE対応Remote MCPエンドポイントおよび楽観的排他制御を実装。',
      highlights: [
        '既存構成からSupabaseを経てAstro・EmDash・Cloudflare（Workers / D1 / R2）へ刷新',
        'OAuth 2.0（PKCE）対応によりAIエージェントとセキュアに連携',
        '玉名市陸上競技協会サイトのEmDash + Cloudflare Workers移行設計も推進中',
      ],
      techStack: [
        'Astro',
        'EmDash',
        'TypeScript',
        'Cloudflare Workers',
        'D1',
        'R2',
        'OAuth 2.0 (PKCE)',
        'MCP',
      ],
      metrics: '記事96件・画像302点 無停止移行',
    },
  ] satisfies ProjectItem[],
  philosophy: [
    {
      title: '課題起点の AI 実装',
      subtitle: 'User-First Engineering',
      description:
        '「生成AIを使うこと」を目的にせず、業務や現場のボトルネックから逆算して RAG・Graph RAG・MCP・自動化の最適な技術構成を選定します。',
    },
    {
      title: 'AI駆動開発 × 堅牢な仕組み化',
      subtitle: 'AI Speed & Guardrails',
      description:
        'Claude CodeやCursorで実装スピードを極限まで高めつつ、認証認可・例外処理・自動テスト・ドキュメント化で「本番で壊れない基盤」を守り抜きます。',
    },
    {
      title: '協業による技術深化と事業貢献',
      subtitle: 'Scale & Collaboration',
      description:
        '少人数環境で0→1をやり切ったからこそ、経験豊富なエンジニアとの協業を通じて大規模負荷対策やアーキテクチャ設計を学び、事業の持続的成長に貢献します。',
    },
  ] satisfies PhilosophyItem[],
  skills: [
    {
      category: 'フロントエンド・言語',
      items: [
        'TypeScript (4〜5年)',
        'Python (3〜4年)',
        'React / Next.js (App Router)',
        'Astro / Vite',
        'Tailwind CSS',
        'Vue.js / Nuxt.js',
      ],
    },
    {
      category: '生成AI・バックエンド',
      items: [
        'Node.js / Express',
        'Azure OpenAI (Responses API)',
        'Amazon Bedrock (Claude / Nova)',
        'RAG / マルチモーダル / Graph RAG',
        'Model Context Protocol (MCP)',
        'Claude Code / Cursor',
        'Zod / OAuth 2.0 (PKCE)',
      ],
    },
    {
      category: 'クラウド・DB・テスト / CI',
      items: [
        'Microsoft Azure (Functions / Durable / Cosmos DB / Entra ID)',
        'AWS (Bedrock / Amplify / Cognito)',
        'Cloudflare (Workers / D1 / R2)',
        'Google Cloud (Cloud Run Jobs / Firestore)',
        'Terraform',
        'PostgreSQL / Supabase / MongoDB',
        'Playwright / Vitest / GitHub Actions',
      ],
    },
  ] satisfies SkillGroup[],
  certifications: [
    {
      name: 'AWS Certified Machine Learning – Specialty',
      provider: 'AWS',
      validUntil: '2027-11-05',
    },
    {
      name: 'Microsoft Certified: Azure Solutions Architect Expert',
      provider: 'Microsoft Azure',
      validUntil: '2027-10-04',
    },
    {
      name: 'Microsoft Certified: Azure Administrator Associate',
      provider: 'Microsoft Azure',
      validUntil: '2027-09-27',
    },
    {
      name: '実用英語技能検定 2級',
      provider: '日本英語検定協会',
      validUntil: '期限なし',
    },
  ] satisfies CertificationItem[],
  workStyle: {
    availability: '2027年4月1日 入社希望（正社員 / フルリモート）',
    location: '熊本県玉名市在住（完全フルリモート希望・オンボーディング等の出社は相談可）',
    schedule: 'フルフレックス制（コアタイム16時まで）または裁量労働制希望',
    scheduleNote:
      '2027年4月より地域中学校陸上部のメインコーチに就任するため、平日16:00〜19:00のうち2時間程度の中抜けをいただきます。7:00〜16:00を中心に空き時間や19:00以降等で実働8時間を確保し、日中の同期連携とドキュメントベースの非同期共有で高い生産性と成果にコミットします。',
  },
} as const;
