import { useState, useMemo } from 'react';
import { data } from '../data.js';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';

const WORK_TYPES = [...new Set(data.workTypeExperience.map((d) => d.work_type))];
const EXPERIENCE_LEVELS = [...new Set(data.workTypeExperience.map((d) => d.experience_level))];

const COMP_COLOR = { Low: 'signal', Medium: 'amber', High: 'alert' };
const COMP_LABEL = {
  Low: 'Persaingan rendah — hidden opportunity',
  Medium: 'Persaingan sedang',
  High: 'Persaingan tinggi — zona merah',
};

export default function Kompetitivitas() {
  const [workType, setWorkType] = useState('Full-time');
  const [expLevel, setExpLevel] = useState('Mid-Senior level');

  const match = useMemo(
    () => data.workTypeExperience.find((d) => d.work_type === workType && d.experience_level === expLevel),
    [workType, expLevel]
  );

  const topIndustries = useMemo(
    () => [...data.hiddenOpportunityIndustry].sort((a, b) => b.total - a.total).slice(0, 10),
    []
  );
  const maxIndustry = topIndustries[0]?.total ?? 1;

  const overview = data.competitivenessOverview;
  const totalOverview = overview.reduce((s, c) => s + c.total, 0);

  const remoteRows = data.remoteVsCompetitiveness;

  return (
    <div>
      <PageHeader
        eyebrow="Sinyal 02 · Kompetitivitas"
        title="Lowongan ini ramai dilihat — tapi ramai dilamar juga?"
        description="Tidak semua lowongan dengan views tinggi punya pelamar yang sebanding. Apply rate (applies ÷ views) jadi penanda kompetisi sesungguhnya, dihitung dari 23.319 lowongan yang punya data pelamar."
      />

      {/* DISTRIBUTION OVERVIEW */}
      <section className="section">
        <h2 className="section__title">Distribusi kompetitivitas lowongan LinkedIn</h2>
        <div className="comp-overview">
          {overview.map((c) => (
            <div className="comp-bar-wrap" key={c.competitiveness}>
              <div className="comp-bar-header">
                <span className={`comp-dot comp-dot--${COMP_COLOR[c.competitiveness]}`} />
                <span className="comp-bar-title">{c.competitiveness}</span>
                <span className="mono comp-bar-pct">{((c.total / totalOverview) * 100).toFixed(1)}%</span>
              </div>
              <p className="comp-bar-desc">{COMP_LABEL[c.competitiveness]}</p>
              <div className="comp-bar-stats">
                <span>rata² <strong className="mono">{c.avg_views}</strong> views</span>
                <span>rata² <strong className="mono">{c.avg_applies}</strong> applies</span>
                <span>apply rate <strong className="mono">{c.avg_apply_rate}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE: CHECK YOUR ODDS */}
      <section className="section section--alt">
        <h2 className="section__title">Cek peluangmu</h2>
        <p className="section__desc">
          Pilih tipe kerja dan level pengalaman yang kamu cari — lihat rata-rata kompetisi di kategori itu,
          berdasarkan 23.319 lowongan yang memiliki data pelamar.
        </p>

        <div className="odds-controls">
          <div className="odds-field">
            <label className="mono">Tipe kerja</label>
            <select value={workType} onChange={(e) => setWorkType(e.target.value)}>
              {WORK_TYPES.map((w) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
          </div>
          <div className="odds-field">
            <label className="mono">Level pengalaman</label>
            <select value={expLevel} onChange={(e) => setExpLevel(e.target.value)}>
              {EXPERIENCE_LEVELS.map((e) => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
          </div>
        </div>

        {match ? (
          <div className="odds-result">
            <div className="odds-result__stats">
              <StatCard label="Rata-rata apply rate" value={match.avg_apply_rate} tone="amber" sub={`dari ${match.count.toLocaleString('id-ID')} lowongan sejenis`} />
              <StatCard label="Rata-rata views" value={match.avg_views} tone="text" sub="penayangan per lowongan" />
              <StatCard label="Rata-rata applies" value={match.avg_applies} tone="text" sub="pelamar per lowongan" />
            </div>
            <div className="odds-result__breakdown">
              <p className="mono odds-result__label">Distribusi kompetisi di kategori ini</p>
              <div className="odds-stack">
                <div className="odds-stack__seg" style={{ width: `${match.low_pct}%`, background: 'var(--signal)' }} title={`Low ${match.low_pct}%`} />
                <div className="odds-stack__seg" style={{ width: `${match.medium_pct}%`, background: 'var(--amber)' }} title={`Medium ${match.medium_pct}%`} />
                <div className="odds-stack__seg" style={{ width: `${match.high_pct}%`, background: 'var(--alert)' }} title={`High ${match.high_pct}%`} />
              </div>
              <div className="odds-stack__legend">
                <span><i style={{ background: 'var(--signal)' }} /> Low {match.low_pct}%</span>
                <span><i style={{ background: 'var(--amber)' }} /> Medium {match.medium_pct}%</span>
                <span><i style={{ background: 'var(--alert)' }} /> High {match.high_pct}%</span>
              </div>
            </div>
          </div>
        ) : (
          <p className="section__desc">Kombinasi ini belum punya cukup data sampel. Coba kombinasi lain.</p>
        )}
      </section>

      {/* TOP HIDDEN OPPORTUNITY INDUSTRIES */}
      <section className="section">
        <h2 className="section__title">Top 10 industri dengan hidden opportunity terbanyak</h2>
        <p className="section__desc">
          Jumlah lowongan berkompetitivitas rendah (apply rate &lt; 0,1) per industri — target strategis kalau
          kamu mau eksposur tinggi tanpa harus berebut dengan ratusan pelamar lain.
        </p>
        <div className="bars">
          {topIndustries.map((ind, i) => (
            <div className="bar-row" key={ind.industry_name}>
              <span className="bar-row__rank mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="bar-row__label" style={{ width: 220 }}>{ind.industry_name}</span>
              <div className="bar-row__track">
                <div className="bar-row__fill bar-row__fill--amber" style={{ width: `${(ind.total / maxIndustry) * 100}%` }} />
              </div>
              <span className="bar-row__value mono">{ind.total}</span>
            </div>
          ))}
        </div>
      </section>

      {/* REMOTE VS COMPETITIVENESS */}
      <section className="section section--alt section--insight">
        <h2 className="section__title">Remote work mengubah peluangmu</h2>
        <p className="section__desc">
          Lowongan remote dengan kompetisi rendah punya views jauh lebih tinggi dari yang tidak disebutkan
          status remote-nya — eksposur besar, kompetisi tetap rendah.
        </p>
        <div className="remote-grid">
          {remoteRows
            .filter((r) => r.competitiveness === 'Low')
            .map((r) => (
              <StatCard
                key={r.remote_status}
                label={r.remote_status === 'Remote' ? 'Lowongan Remote (Low Comp.)' : 'Status Remote Tidak Disebutkan (Low Comp.)'}
                value={r.avg_views}
                unit="views avg"
                tone={r.remote_status === 'Remote' ? 'signal' : 'text'}
                sub={`${r.total.toLocaleString('id-ID')} lowongan · apply rate ${r.avg_apply_rate}`}
              />
            ))}
        </div>
        <div className="card insight-note">
          <p>
            <strong>Strategi:</strong> kombinasi remote + low competitiveness adalah salah satu titik paling
            strategis di seluruh dataset — eksposur (views) tinggi karena dilihat lebih banyak orang, namun
            apply rate-nya tetap rendah karena kandidat sering ragu melamar posisi remote tanpa info lengkap.
          </p>
        </div>
      </section>

      <style>{`
        .comp-overview {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: 24px;
        }
        .comp-bar-wrap {
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: var(--radius);
          padding: 20px;
        }
        .comp-bar-header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
        .comp-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
        .comp-dot--signal { background: var(--signal); }
        .comp-dot--amber { background: var(--amber); }
        .comp-dot--alert { background: var(--alert); }
        .comp-bar-title { font-weight: 600; font-size: 14.5px; }
        .comp-bar-pct { margin-left: auto; font-size: 16px; color: var(--text); }
        .comp-bar-desc { font-size: 12px; color: var(--text-faint); margin-bottom: 14px; }
        .comp-bar-stats { display: flex; flex-direction: column; gap: 5px; font-size: 12px; color: var(--text-dim); }
        .comp-bar-stats strong { color: var(--text); font-weight: 600; }

        .odds-controls { display: flex; gap: 16px; margin-bottom: 28px; flex-wrap: wrap; }
        .odds-field { display: flex; flex-direction: column; gap: 8px; }
        .odds-field label { font-size: 10.5px; color: var(--text-faint); letter-spacing: 0.06em; text-transform: uppercase; }
        .odds-field select { min-width: 220px; }

        .odds-result__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 24px; }
        .odds-result__breakdown { background: var(--bg-card); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px; }
        .odds-result__label { font-size: 11px; color: var(--text-faint); margin-bottom: 12px; letter-spacing: 0.04em; }
        .odds-stack { display: flex; height: 14px; border-radius: 999px; overflow: hidden; }
        .odds-stack__seg { transition: width 0.3s ease; }
        .odds-stack__legend { display: flex; gap: 18px; margin-top: 12px; font-size: 12px; color: var(--text-dim); }
        .odds-stack__legend span { display: flex; align-items: center; gap: 6px; }
        .odds-stack__legend i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }

        .remote-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-bottom: 20px; }

        @media (max-width: 880px) {
          .comp-overview { grid-template-columns: 1fr; }
          .odds-result__stats { grid-template-columns: 1fr; }
          .remote-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
