export default function StatCard({ label, value, unit, tone = 'signal', sub }) {
  return (
    <div className="stat-card">
      <div className="stat-card__label">{label}</div>
      <div className={`stat-card__value stat-card__value--${tone}`}>
        <span className="mono">{value}</span>
        {unit && <span className="stat-card__unit">{unit}</span>}
      </div>
      {sub && <div className="stat-card__sub">{sub}</div>}

      <style>{`
        .stat-card {
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: var(--radius);
          padding: 20px 22px;
          min-width: 0;
        }
        .stat-card__label {
          font-size: 12px;
          color: var(--text-dim);
          margin-bottom: 10px;
          line-height: 1.4;
        }
        .stat-card__value {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 700;
          display: flex;
          align-items: baseline;
          gap: 6px;
        }
        .stat-card__value--signal { color: var(--signal); }
        .stat-card__value--alert { color: var(--alert); }
        .stat-card__value--amber { color: var(--amber); }
        .stat-card__value--text { color: var(--text); }
        .stat-card__unit {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-faint);
        }
        .stat-card__sub {
          font-size: 12px;
          color: var(--text-faint);
          margin-top: 8px;
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
}
