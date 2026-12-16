import { describe, expect, it } from 'vitest';
import { PROFILE } from './profile';

describe('PROFILE data integrity', () => {
  it('実務プロジェクトと個人開発プロジェクトの両方が定義されている', () => {
    const work = PROFILE.projects.filter((p) => p.category === 'Work Experience');
    const personal = PROFILE.projects.filter((p) => p.category === 'Personal / OSS');

    expect(work.length).toBeGreaterThanOrEqual(3);
    expect(personal.length).toBeGreaterThanOrEqual(4);
  });

  it('すべてのプロジェクトに課題・解決策・技術スタックが設定されている', () => {
    for (const project of PROFILE.projects) {
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.challenge.length).toBeGreaterThan(0);
      expect(project.solution.length).toBeGreaterThan(0);
      expect(project.techStack.length).toBeGreaterThan(0);
    }
  });

  it('失効済み資格（Azure AI Engineer Associate）が含まれていない', () => {
    const hasExpiredCert = PROFILE.certifications.some((c) =>
      c.name.includes('Azure AI Engineer Associate')
    );
    expect(hasExpiredCert).toBe(false);
  });
});
