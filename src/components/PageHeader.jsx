export default function PageHeader({ eyebrow, title, description }) {
  return (
    <div className="page-header">
      <div className="eyebrow">
        <span className="pulse-dot" />
        {eyebrow}
      </div>
      <h1>{title}</h1>
      {description && <p className="page-header__desc">{description}</p>}

      <style>{`
        .page-header {
          padding: 56px 48px 32px;
          border-bottom: 1px solid var(--line);
        }
        .page-header h1 {
          font-size: clamp(28px, 3.4vw, 42px);
          margin-top: 14px;
          max-width: 760px;
        }
        .page-header__desc {
          margin-top: 14px;
          font-size: 15px;
          color: var(--text-dim);
          max-width: 600px;
          line-height: 1.6;
        }
        @media (max-width: 880px) {
          .page-header {
            padding: 80px 24px 28px;
          }
        }
      `}</style>
    </div>
  );
}
