import { useState, useMemo } from 'react';
import { data } from '../data.js';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';

const CATEGORIES = [...new Set(data.keywordPerCategory.map((d) => d.job_category))];
const INDUSTRIES = [...new Set(data.skillPerIndustry.map((d) => d.industry_name))].sort();

export default function Skill() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [industry, setIndustry] = useState(INDUSTRIES[0]);

  const topSkills = useMemo(() => data.skillFrequency.slice(0, 10), []);
  const maxSkill = topSkills[0]?.count ?? 1;

  const keywords = useMemo(
    () => data.keywordPerCategory.filter((d) => d.job_category === category).sort((a, b) => a.rank - b.rank),
    [category]
  );
  const maxKeyword = keywords[0]?.count ?? 1;

  const industrySkills = useMemo(
    () =>
      data.skillPerIndustry
        .filter((d) => d.industry_name === industry)
        .sort((a, b) => b.count - a.count)
        .slice(0, 8),
    [industry]
  );
  const maxIndustrySkill = industrySkills[0]?.count ?? 1;

  return (
    <div>
      <PageHeader
        eyebrow="Sinyal 01 · Skill & Kompetensi"
        title="Skill apa yang sebenarnya dicari?"
        description="213.768 entri kompetensi dari job_skills LinkedIn dipetakan jadi 35 domain. Tapi domain saja nggak cukup spesifik — gulir ke bawah untuk lihat keyword teknis per kategori kerja dan per industri."
      />

      <section className="section">
        <h2 className="section__title">Top 10 domain kompetensi paling dicari</h2>
        <p className="section__desc">Dari seluruh lowongan, ini domain yang paling sering muncul di label skill.</p>
        <div className="bars">
          {topSkills.map((s, i) => (
            <div className="bar-row" key={s.skill_name}>
              <span className="bar-row__rank mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="bar-row__label">{s.skill_name}</span>
              <div className="bar-row__track">
                <div
                  className="bar-row__fill"
                  style={{ width: `${(s.count / maxSkill) * 100}%` }}
                />
              </div>
              <span className="bar-row__value mono">{s.count.toLocaleString('id-ID')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="section__head-row">
          <div>
            <h2 className="section__title">Keyword teknis spesifik per kategori kerja</h2>
            <p className="section__desc">
              Domain umum nggak cukup buat ATS. Pilih jalur karier untuk lihat keyword teknis paling sering
              muncul di deskripsi lowongan — ini yang sebaiknya muncul di CV-mu.
            </p>
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="keyword-grid">
          {keywords.map((k) => (
            <div className="keyword-pill" key={k.technical_skill}>
              <div className="keyword-pill__top">
                <span className="keyword-pill__rank mono">#{k.rank}</span>
                <span className="keyword-pill__count mono">{k.count.toLocaleString('id-ID')}</span>
              </div>
              <div className="keyword-pill__name">{k.technical_skill}</div>
              <div className="keyword-pill__track">
                <div className="keyword-pill__fill" style={{ width: `${(k.count / maxKeyword) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head-row">
          <div>
            <h2 className="section__title">Kompetensi paling dicari per industri</h2>
            <p className="section__desc">
              Industri yang sama bisa minta kombinasi skill yang sangat berbeda. Pilih industri tujuanmu.
            </p>
          </div>
          <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>
        </div>

        <div className="bars">
          {industrySkills.map((s) => (
            <div className="bar-row" key={s.skill_name}>
              <span className="bar-row__label" style={{ width: 180 }}>{s.skill_name}</span>
              <div className="bar-row__track">
                <div
                  className="bar-row__fill bar-row__fill--amber"
                  style={{ width: `${(s.count / maxIndustrySkill) * 100}%` }}
                />
              </div>
              <span className="bar-row__value mono">{s.count.toLocaleString('id-ID')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--insight">
        <div className="insight-grid">
          <StatCard label="Domain kompetensi teridentifikasi" value="35" tone="signal" sub="dari 213.768 entri skill di seluruh lowongan" />
          <StatCard label="Skill paling dominan di Software Engineering" value="SQL & Java" tone="text" sub="1.363 dan 1.335 kemunculan" />
          <StatCard label="Skill paling dominan di Finance" value="Tax & Excel" tone="text" sub="9.187 dan 1.343 kemunculan" />
        </div>
        <div className="card insight-note">
          <p>
            <strong>Implikasi untuk CV-mu:</strong> jangan cuma tulis "Information Technology" atau
            "Finance" sebagai skill umum. ATS dan recruiter mencari keyword teknis yang spesifik —
            gunakan tool di atas untuk cek keyword yang relevan dengan kategori dan industri yang kamu tuju,
            lalu pastikan kata-kata itu benar-benar ada di CV dan profil LinkedIn-mu.
          </p>
        </div>
      </section>

      <style>{`
        .keyword-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 12px;
          margin-top: 24px;
        }
        .keyword-pill {
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: var(--radius-sm);
          padding: 14px 16px;
        }
        .keyword-pill__top { display: flex; justify-content: space-between; margin-bottom: 8px; }
        .keyword-pill__rank { font-size: 11px; color: var(--signal); }
        .keyword-pill__count { font-size: 11px; color: var(--text-faint); }
        .keyword-pill__name { font-size: 14px; font-weight: 600; margin-bottom: 10px; text-transform: capitalize; }
        .keyword-pill__track { height: 5px; background: var(--bg); border-radius: 999px; overflow: hidden; }
        .keyword-pill__fill { height: 100%; background: var(--signal); border-radius: 999px; }

        .insight-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin-bottom: 20px;
        }

        @media (max-width: 880px) {
          .keyword-grid { grid-template-columns: repeat(2, 1fr); }
          .insight-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
