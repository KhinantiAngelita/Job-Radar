import { useState, useMemo } from 'react';
import { data } from '../data.js';
import PageHeader from '../components/PageHeader.jsx';

const DAY_LABELS = {
  '1_Minggu': 'Minggu', '2_Senin': 'Senin', '3_Selasa': 'Selasa', '4_Rabu': 'Rabu',
  '5_Kamis': 'Kamis', '6_Jumat': 'Jumat', '7_Sabtu': 'Sabtu',
};
const DAY_ORDER = ['1_Minggu', '2_Senin', '3_Selasa', '4_Rabu', '5_Kamis', '6_Jumat', '7_Sabtu'];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

function rateColor(rate) {
  // rate ranges roughly 0.13 - 0.30 based on dataset
  if (rate == null) return null;
  const t = Math.min(1, Math.max(0, (rate - 0.13) / (0.30 - 0.13)));
  // interpolate signal (low) -> amber (mid) -> alert (high)
  if (t < 0.5) {
    const tt = t / 0.5;
    return mix('#3DD9C4', '#F2B84B', tt);
  }
  const tt = (t - 0.5) / 0.5;
  return mix('#F2B84B', '#FF6B4A', tt);
}
function mix(c1, c2, t) {
  const a = hexToRgb(c1), b = hexToRgb(c2);
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r},${g},${bl})`;
}
function hexToRgb(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

export default function Waktu() {
  const [hovered, setHovered] = useState(null);

  const grid = useMemo(() => {
    const map = {};
    data.heatmapDayHour.forEach((d) => {
      map[`${d.day_name}-${d.post_hour}`] = d;
    });
    return map;
  }, []);

  const dailyRows = useMemo(
    () => [...data.temporalDaily].sort((a, b) => DAY_ORDER.indexOf(a.day_name) - DAY_ORDER.indexOf(b.day_name)),
    []
  );
  const maxDaily = Math.max(...dailyRows.map((r) => r.total));

  const hourlyRows = useMemo(() => [...data.temporalHourly].sort((a, b) => a.post_hour - b.post_hour), []);
  const maxHourly = Math.max(...hourlyRows.map((r) => r.total));

  const best = useMemo(() => {
    const valid = data.heatmapDayHour.filter((d) => d.total >= 20);
    return [...valid].sort((a, b) => a.avg_apply_rate - b.avg_apply_rate).slice(0, 5);
  }, []);
  const worst = useMemo(() => {
    const valid = data.heatmapDayHour.filter((d) => d.total >= 20);
    return [...valid].sort((a, b) => b.avg_apply_rate - a.avg_apply_rate).slice(0, 5);
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="Sinyal 04 · Waktu Melamar"
        title="Kapan harus menekan tombol Apply?"
        description="Hari dan jam posting tidak selalu berarti kompetisi yang sama. Heatmap di bawah memetakan apply rate rata-rata pada 64 kombinasi hari × jam yang memiliki cukup data sampel (≥20 lowongan)."
      />

      {/* HEATMAP */}
      <section className="section">
        <h2 className="section__title">Peta kompetisi: hari × jam</h2>
        <p className="section__desc">
          Hijau = kompetisi rendah, kuning = sedang, oranye = tinggi. Arahkan kursor ke sel untuk detail. Sel kosong berarti sampel datanya terlalu kecil untuk dipercaya.
        </p>

        <div className="heatmap-wrap">
          <div className="heatmap">
            <div className="heatmap__corner" />
            {HOURS.map((h) => (
              <div className="heatmap__hour-label mono" key={h}>{h}</div>
            ))}
            {DAY_ORDER.map((day) => (
              <div className="heatmap__row" key={day}>
                <div className="heatmap__day-label">{DAY_LABELS[day]}</div>
                {HOURS.map((h) => {
                  const cell = grid[`${day}-${h}`];
                  const color = cell ? rateColor(cell.avg_apply_rate) : null;
                  const isHovered = hovered && hovered.day === day && hovered.hour === h;
                  return (
                    <div
                      key={h}
                      className="heatmap__cell"
                      style={{ background: color ?? 'var(--bg-card)', opacity: color ? 1 : 0.4 }}
                      onMouseEnter={() => cell && setHovered({ day, hour: h, ...cell })}
                      onMouseLeave={() => setHovered(null)}
                    >
                      {isHovered && <div className="heatmap__ring" />}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="heatmap__legend">
          <span className="mono">Apply rate:</span>
          <div className="heatmap__legend-scale" />
          <span className="mono">rendah → tinggi</span>
        </div>

        {hovered ? (
          <div className="heatmap__tooltip card">
            <span className="eyebrow"><span className="pulse-dot" />{DAY_LABELS[hovered.day]}, jam {hovered.hour}:00</span>
            <div className="heatmap__tooltip-stats">
              <span>Apply rate <strong className="mono">{hovered.avg_apply_rate}</strong></span>
              <span>Sampel <strong className="mono">{hovered.total}</strong> lowongan</span>
            </div>
          </div>
        ) : (
          <div className="heatmap__tooltip card heatmap__tooltip--idle">
            <p>Arahkan kursor ke salah satu sel heatmap untuk melihat detail apply rate dan jumlah sampel.</p>
          </div>
        )}
      </section>

      {/* BEST / WORST TIMES */}
      <section className="section section--alt">
        <div className="time-cols">
          <div>
            <h3 className="time-cols__title time-cols__title--good">Waktu paling strategis</h3>
            <p className="section__desc">Apply rate terendah — kompetisi mereda, pelamar baru belum ramai.</p>
            <div className="time-list">
              {best.map((b) => (
                <div className="time-item" key={`${b.day_name}-${b.post_hour}`}>
                  <span className="time-item__dot" style={{ background: 'var(--signal)' }} />
                  <span className="time-item__label">{DAY_LABELS[b.day_name]}, {String(b.post_hour).padStart(2, '0')}:00</span>
                  <span className="mono time-item__rate">{b.avg_apply_rate}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="time-cols__title time-cols__title--bad">Waktu paling kompetitif</h3>
            <p className="section__desc">Apply rate tertinggi — hindari kalau mau eksposur tanpa keramaian pelamar.</p>
            <div className="time-list">
              {worst.map((b) => (
                <div className="time-item" key={`${b.day_name}-${b.post_hour}`}>
                  <span className="time-item__dot" style={{ background: 'var(--alert)' }} />
                  <span className="time-item__label">{DAY_LABELS[b.day_name]}, {String(b.post_hour).padStart(2, '0')}:00</span>
                  <span className="mono time-item__rate">{b.avg_apply_rate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VOLUME PER DAY */}
      <section className="section">
        <h2 className="section__title">Volume posting per hari</h2>
        <p className="section__desc">Kamis paling ramai diposting — tapi ramai posting bukan berarti ramai kompetisi.</p>
        <div className="bars waktu-bars">
          {dailyRows.map((r) => (
            <div className="bar-row" key={r.day_name}>
              <span className="bar-row__label">{DAY_LABELS[r.day_name]}</span>
              <div className="bar-row__track">
                <div className="bar-row__fill" style={{ width: `${(r.total / maxDaily) * 100}%` }} />
              </div>
              <span className="bar-row__value mono">{r.total.toLocaleString('id-ID')}</span>
            </div>
          ))}
        </div>
      </section>

      {/* VOLUME PER HOUR */}
      <section className="section section--alt section--insight">
        <h2 className="section__title">Volume posting per jam</h2>
        <p className="section__desc">Dua puncak: tengah malam (00:00) dan malam hari (20:00) — mengindikasikan banyak posting otomatis/terjadwal, bukan manual di jam kerja.</p>
        <div className="bars waktu-bars">
          {hourlyRows.map((r) => (
            <div className="bar-row" key={r.post_hour}>
              <span className="bar-row__label">{String(r.post_hour).padStart(2, '0')}:00</span>
              <div className="bar-row__track">
                <div className="bar-row__fill bar-row__fill--amber" style={{ width: `${(r.total / maxHourly) * 100}%` }} />
              </div>
              <span className="bar-row__value mono">{r.total.toLocaleString('id-ID')}</span>
            </div>
          ))}
        </div>

        <div className="card insight-note" style={{ marginTop: 28 }}>
          <p>
            <strong>Strategi:</strong> melamar sesaat setelah jam-jam sepi posting (dini hari Senin atau Rabu)
            memberi peluang lebih besar dilihat lebih dulu sebelum gelombang pelamar lain datang, dibanding
            melamar di jam-jam ramai seperti Kamis malam atau Jumat dini hari.
          </p>
        </div>
      </section>

      <style>{`
        .heatmap-wrap { overflow-x: auto; padding-bottom: 8px; }
        .heatmap {
          display: grid;
          grid-template-columns: 70px repeat(24, 26px);
          gap: 3px;
          min-width: 700px;
        }
        .heatmap__corner { }
        .heatmap__hour-label {
          font-size: 9px;
          color: var(--text-faint);
          text-align: center;
          padding-bottom: 4px;
        }
        .heatmap__row {
          display: grid;
          grid-template-columns: 70px repeat(24, 26px);
          gap: 3px;
          grid-column: 1 / -1;
        }
        .heatmap__day-label {
          font-size: 12px;
          color: var(--text-dim);
          display: flex;
          align-items: center;
          padding-right: 6px;
        }
        .heatmap__cell {
          width: 26px;
          height: 22px;
          border-radius: 4px;
          position: relative;
          cursor: pointer;
          transition: transform 0.1s ease;
        }
        .heatmap__cell:hover { transform: scale(1.15); z-index: 2; }
        .heatmap__ring {
          position: absolute;
          inset: -2px;
          border: 1.5px solid var(--text);
          border-radius: 6px;
        }
        .heatmap__legend {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 18px;
          font-size: 11px;
          color: var(--text-faint);
        }
        .heatmap__legend-scale {
          width: 140px;
          height: 8px;
          border-radius: 999px;
          background: linear-gradient(90deg, #3DD9C4, #F2B84B, #FF6B4A);
        }
        .heatmap__tooltip { margin-top: 18px; max-width: 360px; padding: 16px 18px; }
        .heatmap__tooltip--idle p { font-size: 12.5px; color: var(--text-faint); }
        .heatmap__tooltip-stats { display: flex; gap: 20px; margin-top: 10px; font-size: 13px; color: var(--text-dim); }
        .heatmap__tooltip-stats strong { color: var(--text); }

        .time-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
        .time-cols__title { font-size: 16px; margin-bottom: 6px; }
        .time-cols__title--good { color: var(--signal); }
        .time-cols__title--bad { color: var(--alert); }
        .time-list { display: flex; flex-direction: column; gap: 10px; }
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
        .time-item__rate { font-size: 13px; color: var(--text-dim); }

        .waktu-bars .bar-row__label { width: 60px; }
        .waktu-bars .bar-row__value { width: 60px; }

        @media (max-width: 880px) {
          .time-cols { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>
    </div>
  );
}
