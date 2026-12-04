export interface ProjectItem {
  id: string;
  title: string;
  category: 'Work Experience' | 'Personal / OSS';
  period: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  metrics?: string;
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
  nameJa: '土山 達輝',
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
      highlights: [
        '検索精度改善（チャンク分割見直し・ハイブリッド検索・プロンプト評価）と運用自動化を推進',
        'Backlog 305件の課題のうち304件を完遂し、継続的な機能改善と障害対応を実現',
        '障害切り分けや定型保守の自動化プランを構築し、運用負荷を削減',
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
      highlights: [
        'Cloudflare Workers 上でリモートMCPサーバーとして稼働し、日常的な分析ワークフローに統合',
        'APIレスポンスの型安全なラップと、AIが誤解釈しにくい粒度でのツール設計を実施',
        '自身のランニング・コーチング活動のデータ分析基盤として実運用中',
      ],
      techStack: ['TypeScript', 'MCP', 'Cloudflare Workers', 'REST API'],
      metrics: '実運用中・19ツール提供',
    },
  ] satisfies ProjectItem[],
  skills: [
    {
      category: 'AI / LLM・エージェント',
      items: ['RAGアーキテクチャ設計', 'Azure OpenAI', 'Model Context Protocol (MCP)', 'プロンプト評価・検証', 'Zod Structured Outputs'],
    },
    {
      category: 'フロントエンド・バックエンド',
      items: ['TypeScript', 'Next.js (App Router)', 'React', 'Node.js', 'Python', 'Tailwind CSS'],
    },
    {
      category: 'クラウド・インフラ・運用',
      items: ['Microsoft Azure', 'AWS', 'Cloudflare Workers', 'GitHub Actions (CI/CD)', 'ドキュメント駆動開発'],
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
