import { useState, useMemo } from 'react';
import { data } from '../data.js';
import PageHeader from '../components/PageHeader.jsx';

const EXP_ORDER = ['Internship', 'Entry level', 'Associate', 'Mid-Senior level', 'Director', 'Executive'];

function fmtUSD(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export default function Gaji() {
  const expRows = useMemo(
    () => [...data.salaryPerExperience].sort((a, b) => EXP_ORDER.indexOf(a.formatted_experience_level) - EXP_ORDER.indexOf(b.formatted_experience_level)),
    []
  );
  const catRows = useMemo(() => [...data.salaryPerCategory].sort((a, b) => b.median_salary - a.median_salary), []);
  const indRows = useMemo(() => [...data.salaryPerIndustry].sort((a, b) => b.median_salary - a.median_salary), []);
  const locRows = useMemo(() => [...data.salaryPerLocation].sort((a, b) => b.median_salary - a.median_salary).slice(0, 10), []);

  const [exp, setExp] = useState(EXP_ORDER[3]);
  const [cat, setCat] = useState(catRows[0]?.job_category);

  const expMatch = expRows.find((r) => r.formatted_experience_level === exp);
  const catMatch = catRows.find((r) => r.job_category === cat);

  const estimate = useMemo(() => {
    if (!expMatch || !catMatch) return null;
    // Blend median of experience level and category as a rough combined estimate
    const blended = (expMatch.median_salary + catMatch.median_salary) / 2;
    return Math.round(blended / 500) * 500;
  }, [expMatch, catMatch]);

  const maxExp = Math.max(...expRows.map((r) => r.median_salary));
  const maxCat = Math.max(...catRows.map((r) => r.median_salary));
  const maxInd = Math.max(...indRows.map((r) => r.median_salary));
  const maxLoc = Math.max(...locRows.map((r) => r.median_salary));

  return (
    <div>
      <PageHeader
        eyebrow="Sinyal 03 · Benchmark Gaji"
        title="Berapa gaji yang realistis untuk posisimu?"
        description="75,9% lowongan LinkedIn tidak mencantumkan rentang gaji. Dari 33.343 data gaji valid yang tersisa, berikut benchmark median tahunan (USD) berdasarkan pengalaman, jalur karier, industri, dan lokasi."
      />

      {/* CALCULATOR */}
      <section className="section section--alt">
        <h2 className="section__title">Estimasi cepat</h2>
        <p className="section__desc">Pilih level pengalaman dan jalur kariermu — lihat estimasi median gabungan.</p>

        <div className="calc-controls">
          <div className="calc-field">
            <label className="mono">Level pengalaman</label>
            <select value={exp} onChange={(e) => setExp(e.target.value)}>
              {EXP_ORDER.map((e) => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
          </div>
          <div className="calc-field">
            <label className="mono">Jalur karier</label>
            <select value={cat} onChange={(e) => setCat(e.target.value)}>
              {catRows.map((c) => (
                <option key={c.job_category} value={c.job_category}>{c.job_category}</option>
              ))}
            </select>
          </div>
        </div>

        {estimate && (
          <div className="calc-result">
            <div className="calc-result__main">
              <span className="calc-result__label mono">Estimasi median gabungan</span>
              <span className="calc-result__value mono">{fmtUSD(estimate)}<span className="calc-result__unit">/tahun</span></span>
            </div>
            <div className="calc-result__breakdown">
              <span>Median {exp}: <strong className="mono">{fmtUSD(expMatch.median_salary)}</strong></span>
              <span>Median {cat}: <strong className="mono">{fmtUSD(catMatch.median_salary)}</strong></span>
            </div>
            <p className="calc-result__note">
              Ini median gabungan dua dimensi, bukan prediksi presisi — gunakan sebagai titik awal negosiasi,
              bukan patokan mutlak. Faktor lokasi (lihat di bawah) bisa menggeser angka ini cukup jauh.
            </p>
          </div>
        )}
      </section>

      {/* BY EXPERIENCE */}
      <section className="section">
        <h2 className="section__title">Berdasarkan tingkat pengalaman</h2>
        <p className="section__desc">Lompatan median hampir 4× lipat dari Internship ke Executive.</p>
        <div className="bars salary-bars">
          {expRows.map((r) => (
            <div className="bar-row" key={r.formatted_experience_level}>
              <span className="bar-row__label salary-label">{r.formatted_experience_level}</span>
              <div className="bar-row__track">
                <div className="bar-row__fill" style={{ width: `${(r.median_salary / maxExp) * 100}%` }} />
              </div>
              <span className="bar-row__value mono">{fmtUSD(r.median_salary)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BY CATEGORY */}
      <section className="section section--alt">
        <h2 className="section__title">Berdasarkan jalur karier</h2>
        <p className="section__desc">Selisih $60K antara jalur tertinggi dan terendah — pertimbangan finansial jangka panjang.</p>
        <div className="bars salary-bars">
          {catRows.map((r) => (
            <div className="bar-row" key={r.job_category}>
              <span className="bar-row__label salary-label">{r.job_category}</span>
              <div className="bar-row__track">
                <div className="bar-row__fill bar-row__fill--amber" style={{ width: `${(r.median_salary / maxCat) * 100}%` }} />
              </div>
              <span className="bar-row__value mono">{fmtUSD(r.median_salary)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BY INDUSTRY */}
      <section className="section">
        <h2 className="section__title">Top 10 industri dengan median gaji tertinggi</h2>
        <div className="bars salary-bars">
          {indRows.map((r) => (
            <div className="bar-row" key={r.industry_name}>
              <span className="bar-row__label salary-label">{r.industry_name}</span>
              <div className="bar-row__track">
                <div className="bar-row__fill" style={{ width: `${(r.median_salary / maxInd) * 100}%` }} />
              </div>
              <span className="bar-row__value mono">{fmtUSD(r.median_salary)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BY LOCATION */}
      <section className="section section--alt section--insight">
        <h2 className="section__title">Top 10 kota dengan median gaji tertinggi</h2>
        <p className="section__desc">9 dari 10 kota teratas berada di California — premium kompensasi Silicon Valley nyata adanya.</p>
        <div className="bars salary-bars">
          {locRows.map((r) => (
            <div className="bar-row" key={r.location}>
              <span className="bar-row__label salary-label">{r.location}</span>
              <div className="bar-row__track">
                <div className="bar-row__fill bar-row__fill--amber" style={{ width: `${(r.median_salary / maxLoc) * 100}%` }} />
              </div>
              <span className="bar-row__value mono">{fmtUSD(r.median_salary)}</span>
            </div>
          ))}
        </div>

        <div className="card insight-note" style={{ marginTop: 28 }}>
          <p>
            <strong>Negosiasi berbasis median, bukan rata-rata:</strong> rata-rata mudah ditarik oleh outlier
            gaji ekstrem di level Executive. Median jauh lebih representatif untuk posisi yang kamu lamar
            sehari-hari — gunakan angka median sebagai jangkar saat negosiasi.
          </p>
        </div>
      </section>

      <style>{`
        .calc-controls { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
        .calc-field { display: flex; flex-direction: column; gap: 8px; }
        .calc-field label { font-size: 10.5px; color: var(--text-faint); letter-spacing: 0.06em; text-transform: uppercase; }
        .calc-field select { min-width: 220px; }

        .calc-result {
          background: var(--bg-card);
          border: 1px solid var(--signal-dim);
          border-radius: var(--radius);
          padding: 24px 26px;
        }
        .calc-result__main { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
        .calc-result__label { font-size: 11px; color: var(--text-faint); letter-spacing: 0.04em; }
        .calc-result__value { font-family: var(--font-display); font-size: 34px; font-weight: 700; color: var(--signal); }
        .calc-result__unit { font-size: 14px; color: var(--text-faint); font-weight: 500; margin-left: 4px; }
        .calc-result__breakdown { display: flex; gap: 24px; font-size: 12.5px; color: var(--text-dim); margin-bottom: 14px; flex-wrap: wrap; }
        .calc-result__breakdown strong { color: var(--text); }
        .calc-result__note { font-size: 12px; color: var(--text-faint); line-height: 1.6; max-width: 560px; }

        .salary-bars .bar-row__value { width: 90px; }
        .salary-label { width: 230px; }

        @media (max-width: 880px) {
          .calc-result__value { font-size: 26px; }
          .salary-label { width: 120px; font-size: 12px; }
        }
      `}</style>
    </div>
  );
}
