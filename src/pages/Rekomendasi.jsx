import { useState, useMemo } from 'react';
import { data } from '../data.js';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';

const EXP_ORDER = ['Internship', 'Entry level', 'Associate', 'Mid-Senior level', 'Director', 'Executive'];
const WORK_TYPES = [...new Set(data.workTypeExperience.map((d) => d.work_type))];
const CATEGORIES = [...new Set(data.keywordPerCategory.map((d) => d.job_category))];
const INDUSTRIES = [...new Set(data.skillPerIndustry.map((d) => d.industry_name))].sort();

function fmtUSD(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export default function Rekomendasi() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [exp, setExp] = useState(EXP_ORDER[3]);
  const [workType, setWorkType] = useState('Full-time');
  const [submitted, setSubmitted] = useState(false);

  // --- Skill: top keywords for chosen category + top skills for chosen industry
  const keywords = useMemo(
    () => data.keywordPerCategory.filter((d) => d.job_category === category).sort((a, b) => a.rank - b.rank).slice(0, 5),
    [category]
  );
  const industrySkills = useMemo(
    () => data.skillPerIndustry.filter((d) => d.industry_name === industry).sort((a, b) => b.count - a.count).slice(0, 5),
    [industry]
  );

  // --- Salary: blended median (experience x category), plus industry median if available
  const expMatch = data.salaryPerExperience.find((r) => r.formatted_experience_level === exp);
  const catMatch = data.salaryPerCategory.find((r) => r.job_category === category);
  const industrySalary = data.salaryPerIndustry.find((r) => r.industry_name === industry);
  const estimate = useMemo(() => {
    if (!expMatch || !catMatch) return null;
    return Math.round(((expMatch.median_salary + catMatch.median_salary) / 2) / 500) * 500;
  }, [expMatch, catMatch]);

  // --- Competitiveness: work type x experience level
  const oddsMatch = data.workTypeExperience.find((d) => d.work_type === workType && d.experience_level === exp);
  const hiddenOpp = data.hiddenOpportunityIndustry.find((d) => d.industry_name === industry);

  // --- Best time: top 3 lowest apply-rate slots overall (kept industry-agnostic, dataset doesn't split by industry)
  const bestTimes = useMemo(() => {
    const valid = data.heatmapDayHour.filter((d) => d.total >= 20);
    return [...valid].sort((a, b) => a.avg_apply_rate - b.avg_apply_rate).slice(0, 3);
  }, []);
  const DAY_LABELS = {
    '1_Minggu': 'Minggu', '2_Senin': 'Senin', '3_Selasa': 'Selasa', '4_Rabu': 'Rabu',
    '5_Kamis': 'Kamis', '6_Jumat': 'Jumat', '7_Sabtu': 'Sabtu',
  };

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Sinyal 05 · Rekomendasi Untukmu"
        title="Satu hasil, gabungan empat sinyal."
        description="Isi profil targetmu sekali — sistem menggabungkan data skill, kompetitivitas, gaji, dan waktu terbaik melamar jadi satu rekomendasi yang relevan dengan tujuanmu."
      />

      {/* WIZARD FORM */}
      <section className="section">
        <h2 className="section__title">Profil targetmu</h2>
        <p className="section__desc">
          Pilih jalur karier, industri tujuan, level pengalaman, dan tipe kerja yang kamu cari.
        </p>

        <div className="wizard" onSubmit={handleSubmit}>
          <div className="wizard__grid">
            <div className="wizard__field">
              <label className="mono">Jalur karier</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="wizard__field">
              <label className="mono">Industri tujuan</label>
              <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div className="wizard__field">
              <label className="mono">Level pengalaman</label>
              <select value={exp} onChange={(e) => setExp(e.target.value)}>
                {EXP_ORDER.map((e2) => <option key={e2} value={e2}>{e2}</option>)}
              </select>
            </div>
            <div className="wizard__field">
              <label className="mono">Tipe kerja</label>
              <select value={workType} onChange={(e) => setWorkType(e.target.value)}>
                {WORK_TYPES.map((w) => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
          </div>
          <button className="btn btn--primary wizard__submit" onClick={handleSubmit}>
            Lihat rekomendasiku →
          </button>
        </div>
      </section>

      {submitted && (
        <>
          {/* SUMMARY HEADER */}
          <section className="section section--alt">
            <div className="result-banner">
              <span className="eyebrow"><span className="pulse-dot" />Rekomendasi untuk</span>
              <h2 className="result-banner__title">
                {category} · {industry} · {exp} · {workType}
              </h2>
            </div>
          </section>

          {/* 1. SKILL */}
          <section className="section">
            <div className="result-block">
              <span className="result-block__num mono">01</span>
              <div className="result-block__body">
                <h3>Skill yang sebaiknya kamu kuasai</h3>
                <p className="section__desc">
                  Keyword teknis paling sering muncul untuk <strong>{category}</strong>, dan kompetensi
                  paling dicari di industri <strong>{industry}</strong>.
                </p>
                <div className="rec-cols">
                  <div className="rec-col">
                    <p className="rec-col__label mono">Keyword · {category}</p>
                    <div className="pill-row">
                      {keywords.map((k) => (
                        <span className="pill" key={k.technical_skill}>{k.technical_skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="rec-col">
                    <p className="rec-col__label mono">Skill domain · {industry}</p>
                    <div className="pill-row">
                      {industrySkills.map((s) => (
                        <span className="pill pill--amber" key={s.skill_name}>{s.skill_name}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. COMPETITIVENESS */}
          <section className="section section--alt">
            <div className="result-block">
              <span className="result-block__num mono">02</span>
              <div className="result-block__body">
                <h3>Tingkat kompetisi yang akan kamu hadapi</h3>
                <p className="section__desc">
                  Berdasarkan kombinasi <strong>{workType}</strong> + <strong>{exp}</strong>, dan posisi
                  hidden opportunity industri <strong>{industry}</strong>.
                </p>
                {oddsMatch ? (
                  <div className="rec-stats">
                    <StatCard label="Rata-rata apply rate" value={oddsMatch.avg_apply_rate} tone="amber" sub={`dari ${oddsMatch.count.toLocaleString('id-ID')} lowongan sejenis`} />
                    <StatCard label="Persaingan rendah (Low)" value={`${oddsMatch.low_pct}%`} tone="signal" sub="proporsi lowongan low-competition" />
                    <StatCard label="Persaingan tinggi (High)" value={`${oddsMatch.high_pct}%`} tone="alert" sub="proporsi lowongan zona merah" />
                  </div>
                ) : (
                  <p className="section__desc rec-empty">Kombinasi tipe kerja dan level ini belum punya cukup data sampel.</p>
                )}

                {hiddenOpp ? (
                  <div className="card insight-note" style={{ marginTop: 16 }}>
                    <p>
                      <strong>{industry}</strong> tercatat memiliki <strong>{hiddenOpp.total}</strong> lowongan
                      berkompetitivitas rendah dengan rata-rata <strong className="mono">{hiddenOpp.avg_views}</strong> views —
                      eksposur cukup baik dengan kompetisi yang tidak terlalu ramai.
                    </p>
                  </div>
                ) : (
                  <div className="card insight-note" style={{ marginTop: 16 }}>
                    <p>Data hidden opportunity spesifik untuk industri ini belum tersedia di dataset.</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* 3. SALARY */}
          <section className="section">
            <div className="result-block">
              <span className="result-block__num mono">03</span>
              <div className="result-block__body">
                <h3>Estimasi gaji yang realistis</h3>
                {estimate ? (
                  <>
                    <div className="calc-result">
                      <div className="calc-result__main">
                        <span className="calc-result__label mono">Estimasi median gabungan</span>
                        <span className="calc-result__value mono">{fmtUSD(estimate)}<span className="calc-result__unit">/tahun</span></span>
                      </div>
                      <div className="calc-result__breakdown">
                        <span>Median {exp}: <strong className="mono">{fmtUSD(expMatch.median_salary)}</strong></span>
                        <span>Median {category}: <strong className="mono">{fmtUSD(catMatch.median_salary)}</strong></span>
                      </div>
                    </div>
                    {industrySalary ? (
                      <p className="section__desc" style={{ marginTop: 14 }}>
                        Industri <strong>{industry}</strong> secara spesifik punya median gaji{' '}
                        <strong className="mono">{fmtUSD(industrySalary.median_salary)}</strong>/tahun — gunakan ini sebagai
                        pembanding tambahan di luar estimasi gabungan di atas.
                      </p>
                    ) : (
                      <p className="section__desc rec-empty" style={{ marginTop: 14 }}>
                        Data gaji spesifik untuk industri <strong>{industry}</strong> belum cukup sampel di dataset —
                        gunakan estimasi gabungan di atas sebagai acuan utama.
                      </p>
                    )}
                  </>
                ) : (
                  <p className="section__desc rec-empty">Data gaji untuk kombinasi ini belum tersedia.</p>
                )}
              </div>
            </div>
          </section>

          {/* 4. TIMING */}
          <section className="section section--alt section--insight">
            <div className="result-block">
              <span className="result-block__num mono">04</span>
              <div className="result-block__body">
                <h3>Kapan sebaiknya melamar</h3>
                <p className="section__desc">
                  Tiga waktu dengan apply rate terendah secara keseluruhan dataset — titik paling strategis
                  untuk menekan tombol "Apply", terlepas dari jalur karier dan industri.
                </p>
                <div className="time-list">
                  {bestTimes.map((b) => (
                    <div className="time-item" key={`${b.day_name}-${b.post_hour}`}>
                      <span className="time-item__dot" style={{ background: 'var(--signal)' }} />
                      <span className="time-item__label">{DAY_LABELS[b.day_name]}, {String(b.post_hour).padStart(2, '0')}:00</span>
                      <span className="mono time-item__rate">apply rate {b.avg_apply_rate}</span>
                    </div>
                  ))}
                </div>

                <div className="card insight-note" style={{ marginTop: 20 }}>
                  <p>
                    <strong>Ringkasan strategi:</strong> lamar posisi {category.toLowerCase()} di industri {industry} sebagai{' '}
                    {exp.toLowerCase()} ({workType.toLowerCase()}), cantumkan keyword teknis di atas pada CV-mu,
                    targetkan ekspektasi gaji di sekitar {estimate ? fmtUSD(estimate) : 'estimasi yang tersedia'}/tahun,
                    dan coba ajukan lamaran pada salah satu jendela waktu dengan kompetisi terendah di atas.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <style>{`
        .wizard__grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }
        .wizard__field { display: flex; flex-direction: column; gap: 8px; }
        .wizard__field label { font-size: 10.5px; color: var(--text-faint); letter-spacing: 0.06em; text-transform: uppercase; }
        .wizard__field select { width: 100%; }
        .wizard__submit { border: none; }

        .result-banner__title { font-size: 20px; margin-top: 10px; max-width: 700px; line-height: 1.4; }

        .result-block { display: flex; gap: 24px; }
        .result-block__num {
          font-size: 13px;
          color: var(--signal);
          flex-shrink: 0;
          width: 32px;
        }
        .result-block__body { flex: 1; min-width: 0; }
        .result-block__body h3 { font-size: 18px; margin-bottom: 10px; }

        .rec-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 20px; }
        .rec-col__label { font-size: 11px; color: var(--text-faint); margin-bottom: 10px; letter-spacing: 0.04em; }
        .pill-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .pill {
          font-size: 12.5px;
          padding: 6px 12px;
          border-radius: 999px;
          background: var(--signal-glow);
          color: var(--signal);
          text-transform: capitalize;
        }
        .pill--amber { background: var(--amber-glow); color: var(--amber); }

        .rec-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 20px; }
        .rec-empty { color: var(--text-faint); font-style: italic; }

        .calc-result {
          background: var(--bg-card);
          border: 1px solid var(--signal-dim);
          border-radius: var(--radius);
          padding: 24px 26px;
          margin-top: 20px;
        }
        .calc-result__main { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
        .calc-result__label { font-size: 11px; color: var(--text-faint); letter-spacing: 0.04em; }
        .calc-result__value { font-family: var(--font-display); font-size: 30px; font-weight: 700; color: var(--signal); }
        .calc-result__unit { font-size: 14px; color: var(--text-faint); font-weight: 500; margin-left: 4px; }
        .calc-result__breakdown { display: flex; gap: 24px; font-size: 12.5px; color: var(--text-dim); flex-wrap: wrap; }
        .calc-result__breakdown strong { color: var(--text); }

        .time-list { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }
        .time-item {
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: var(--radius-sm);
          padding: 10px 14px;
        }
        .time-item__dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .time-item__label { font-size: 13px; flex: 1; }
        .time-item__rate { font-size: 12.5px; color: var(--text-dim); }

        @media (max-width: 880px) {
          .wizard__grid { grid-template-columns: 1fr 1fr; }
          .rec-cols { grid-template-columns: 1fr; }
          .rec-stats { grid-template-columns: 1fr; }
          .result-block { flex-direction: column; gap: 10px; }
        }
        @media (max-width: 560px) {
          .wizard__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
