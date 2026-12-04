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
  provider: 'Microsoft Azure' | 'AWS';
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
  role: 'AI Application & Cloud Engineer',
  location: '熊本県（フルリモート希望）',
  headline: '生成AI（RAG・MCP）の設計・実装から運用自動化まで一気通貫でやり切るエンジニア',
  subHeadline:
    'R&D部門にて社内・顧客向け生成AIシステム（RAGチャットボット・保守自動化）をリード。個人ではカスタムMCPサーバーや技術検証を継続的に開発・発信しています。',
  links: {
    github: 'https://github.com/tatsuki-github',
    qiita: 'https://qiita.com/tatsuki-tsuchiyama',
  },
  stats: [
    { label: '実務課題完了数 (Backlog)', value: '328件', detail: '6プロジェクト累計' },
    { label: 'Qiita 技術記事', value: '59本+', detail: '570 Contributions / 最多238いいね' },
    { label: 'クラウド・AI資格', value: '4資格', detail: 'AWS ML / Azure Architect・AI' },
  ],
  projects: [
    {
      id: 'rag-chatbot',
      title: 'エンタープライズ向け 生成AI・RAGチャットボット開発',
      category: 'Work Experience',
      period: '2023.04 - 現在',
      summary:
        'R&D戦略チームにて、Azure OpenAI / RAG を活用した業務チャットボットの設計・実装・プロンプト改善・保守自動化を一貫して担当。',
      challenge:
        'ドキュメント形式の違いによる検索精度のばらつきと、問い合わせ・障害切り分け・定型保守の属人化が課題。',
      solution:
        '文書構造に応じたチャンク分割・ハイブリッド検索のチューニングに加え、定型保守フローの自動化プランを構築し運用負荷を削減。',
      highlights: [
        '検索精度改善（チャンク設計・プロンプト評価）と保守運用自動化を主導',
        'Backlog 305件の課題のうち304件を完遂し、継続的な機能改善と障害対応を実現',
        '仕様変更や問い合わせ対応をドキュメント化し、チーム全体の再現性を向上',
      ],
      techStack: ['TypeScript', 'Python', 'Azure OpenAI', 'RAG', 'Azure'],
      metrics: '担当課題 304 / 305件 完了',
    },
    {
      id: 'garmin-mcp',
      title: 'Garmin Connect & Runner DB カスタム MCP サーバー',
      category: 'Personal / OSS',
      period: '2025 - 現在',
      summary:
        'Model Context Protocol (MCP) を用いて、ウェアラブル端末のトレーニングデータ・睡眠・HRV指標をAIエージェントから直接分析・参照できるカスタムMCPサーバー群を構築。',
      challenge:
        '複数エンドポイントに分散した生データをそのまま渡すと、AIエージェントのコンテキスト消費や誤解釈が発生しやすい。',
      solution:
        'Cloudflare Workers 上に用途別（睡眠・HRV・Body Battery・アクティビティ等）の19ツールを型安全に整理し、LLMが扱いやすい粒度に統合。',
      highlights: [
        'リモートMCPサーバーとして常時稼働させ、日常的な分析ワークフローに統合',
        '入出力スキーマを明確化し、AIによるツール呼び出しの安定性を担保',
        '自身のランニング・コーチング活動のデータ分析基盤として実運用中',
      ],
      techStack: ['TypeScript', 'MCP', 'Cloudflare Workers', 'REST API'],
      metrics: '実運用中・19ツール提供',
    },
  ] satisfies ProjectItem[],
  philosophy: [
    {
      title: '課題起点の AI 実装',
      subtitle: 'User-First Engineering',
      description:
        '「生成AIを使うこと」を目的にせず、業務ボトルネックから逆算して RAG・MCP・自動化の最適な技術構成を選定します。',
    },
    {
      title: '運用に耐える品質担保',
      subtitle: 'Production Readiness',
      description:
        'PoC で終わらせず、型安全・境界バリデーション・テスト・保守自動化まで見据えて「本番で動き続けるコード」を書きます。',
    },
    {
      title: '非同期・ドキュメント駆動で自走',
      subtitle: 'Async Ownership',
      description:
        'フルリモート環境でも設計判断や検証結果をドキュメント化し、先回りで課題を完了までやり切る開発スタイルを徹底しています。',
    },
  ] satisfies PhilosophyItem[],
  skills: [
    {
      category: 'AI / LLM・エージェント',
      items: [
        'RAGアーキテクチャ設計',
        'Azure OpenAI',
        'Model Context Protocol (MCP)',
        'プロンプト評価・検証',
        'Zod Structured Outputs',
      ],
    },
    {
      category: 'フロントエンド・バックエンド',
      items: ['TypeScript', 'Next.js (App Router)', 'React', 'Node.js', 'Python', 'Tailwind CSS'],
    },
    {
      category: 'クラウド・インフラ・運用',
      items: [
        'Microsoft Azure',
        'AWS',
        'Cloudflare Workers',
        'GitHub Actions (CI/CD)',
        'ドキュメント駆動開発',
      ],
    },
  ] satisfies SkillGroup[],
  certifications: [
    {
      name: 'AWS Certified Machine Learning - Specialty',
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
      name: 'Microsoft Certified: Azure AI Engineer Associate',
      provider: 'Microsoft Azure',
      validUntil: '2026-12-13（更新予定）',
    },
  ] satisfies CertificationItem[],
  workStyle: {
    availability: '2027年4月1日 入社可能（正社員 / フルリモート希望）',
    location: '熊本県拠点（フルリモート希望・月1回程度の福岡/県内出社は相談可）',
    schedule: '平日 8:00〜16:00 ＋ 19:00〜20:00（計8時間）またはフルフレックス',
    scheduleNote:
      '地域陸上クラブのメインコーチ活動のため平日16:00〜19:00は離席しますが、朝〜夕方と夜間で安定した8時間稼働を確保し、Slack・GitHub・ドキュメントベースの非同期開発で高い生産性を維持します。',
  },
} as const;
