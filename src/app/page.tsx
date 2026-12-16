import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  ExternalLink,
  Heart,
  MapPin,
  Rocket,
  Terminal,
} from 'lucide-react';
import { PROFILE, type ProjectItem } from '@/data/profile';
import { fetchQiitaShowcase } from '@/lib/qiita';

function ProjectCard({ project }: { project: ProjectItem }) {
  const isWork = project.category === 'Work Experience';

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isWork ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            {project.category}
          </span>
          <span className="text-xs font-medium text-slate-500">{project.period}</span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>

        <div className="mt-4 space-y-2 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs leading-relaxed">
          <div>
            <span className="font-bold text-slate-700">課題：</span>
            <span className="text-slate-600">{project.challenge}</span>
          </div>
          <div>
            <span className="font-bold text-blue-700">技術的工夫：</span>
            <span className="text-slate-700">{project.solution}</span>
          </div>
        </div>

        <ul className="mt-4 space-y-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        {project.metrics && (
          <p className="mb-3 text-xs font-semibold text-emerald-700">
            成果指標: {project.metrics}
          </p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default async function PortfolioHomePage() {
  const qiita = await fetchQiitaShowcase('tatsuki-tsuchiyama');
  const workProjects = PROFILE.projects.filter((p) => p.category === 'Work Experience');
  const personalProjects = PROFILE.projects.filter((p) => p.category === 'Personal / OSS');

  return (
    <div className="space-y-16">
      {/* 1. Hero Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <MapPin className="h-3.5 w-3.5" />
          <span>{PROFILE.location} / 2027年4月入社希望</span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {PROFILE.name}
          <span className="ml-3 text-base font-medium text-slate-500 sm:text-lg">
            {PROFILE.nameJa}
          </span>
        </h1>
        <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-blue-600">
          {PROFILE.role}
        </p>

        <p className="mt-5 text-lg font-semibold leading-snug text-slate-800 sm:text-xl">
          {PROFILE.headline}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {PROFILE.subHeadline}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            <Code2 className="h-4 w-4" />
            GitHub を見る
          </a>
          <a
            href={PROFILE.links.qiita}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <BookOpen className="h-4 w-4 text-emerald-600" />
            Qiita 技術記事
          </a>
          <a
            href="#workstyle"
            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            <Clock className="h-4 w-4" />
            希望稼働条件を確認
          </a>
        </div>

        {/* 定量実績KPI */}
        <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="mt-0.5 text-xs text-slate-600">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Projects & Experience */}
      <section id="projects" className="space-y-10">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">
                実務プロジェクト（Work Experience）
              </h2>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              2023.04〜現在 / {workProjects.length}領域
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Rocket className="h-5 w-5 text-emerald-600" />
              <h2 className="text-xl font-bold text-slate-900">
                個人開発・AI基盤（Personal / OSS）
              </h2>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              企画〜IaC・運用 / {personalProjects.length}プロジェクト
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {personalProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Engineering Philosophy */}
      <section id="philosophy" className="space-y-6">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">
            開発スタンス（Engineering Philosophy）
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE.philosophy.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                {item.subtitle}
              </p>
              <h3 className="mt-1 text-base font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Qiita Technical Writing */}
      <section id="writing" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900">技術アウトプット（Qiita）</h2>
          </div>
          <a
            href={PROFILE.links.qiita}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline"
          >
            すべての記事を見る
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {[
            { heading: '人気の記事（いいね順）', articles: qiita.popular },
            { heading: '最新の記事', articles: qiita.latest },
          ].map((group) => (
            <div
              key={group.heading}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                {group.heading}
              </h3>
              <ul className="mt-4 divide-y divide-slate-100">
                {group.articles.map((article) => (
                  <li key={article.id} className="py-3 first:pt-0 last:pb-0">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-600">
                        {article.title}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1 font-medium text-rose-600">
                          <Heart className="h-3.5 w-3.5" />
                          {article.likes_count}
                        </span>
                        <span>{article.created_at.slice(0, 10)}</span>
                        <div className="flex flex-wrap gap-1">
                          {article.tags.slice(0, 3).map((t) => (
                            <span
                              key={t.name}
                              className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600"
                            >
                              {t.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Skills & Certifications */}
      <section id="skills" className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">技術スタック</h2>
          </div>

          <div className="mt-5 space-y-5">
            {PROFILE.skills.map((group) => (
              <div key={group.category}>
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {group.category}
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900">保有資格（Cloud / AI・英語）</h2>
          </div>

          <ul className="mt-5 space-y-3">
            {PROFILE.certifications.map((cert) => (
              <li
                key={cert.name}
                className="rounded-xl border border-slate-100 bg-slate-50 p-3.5"
              >
                <p className="text-sm font-semibold text-slate-900">{cert.name}</p>
                <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                  <span>{cert.provider}</span>
                  <span>
                    {cert.validUntil === '期限なし'
                      ? '有効期限: なし'
                      : `有効期限: ${cert.validUntil}`}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Work Style & Availability */}
      <section
        id="workstyle"
        className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/80 to-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">希望する働き方・稼働条件</h2>
        </div>

        <dl className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200/80 bg-white p-4">
            <dt className="text-xs font-semibold text-slate-500">入社希望時期・雇用形態</dt>
            <dd className="mt-1 text-sm font-bold text-slate-900">
              {PROFILE.workStyle.availability}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-4">
            <dt className="text-xs font-semibold text-slate-500">勤務地・リモート</dt>
            <dd className="mt-1 text-sm font-bold text-slate-900">{PROFILE.workStyle.location}</dd>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-4">
            <dt className="text-xs font-semibold text-slate-500">希望稼働時間帯</dt>
            <dd className="mt-1 text-sm font-bold text-slate-900">{PROFILE.workStyle.schedule}</dd>
          </div>
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          {PROFILE.workStyle.scheduleNote}
        </p>
      </section>
    </div>
  );
}
