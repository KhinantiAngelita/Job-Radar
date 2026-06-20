import { Link } from 'react-router-dom';
import { data } from '../data.js';

const TOOLS = [
  {
    to: '/skill',
    code: '01',
    title: 'Skill & Kompetensi',
    desc: 'Skill teknis apa yang sebenarnya dicari per industri dan kategori kerja — biar CV-mu nggak nembak asal.',
    stat: '35 domain kompetensi',
    tone: 'signal',
  },
  {
    to: '/kompetitivitas',
    code: '02',
    title: 'Kompetitivitas',
    desc: 'Cek tingkat persaingan lowongan dan temukan hidden opportunity — banyak dilihat, sedikit dilamar.',
    stat: '26,8% peluang tersembunyi',
    tone: 'amber',
  },
  {
    to: '/gaji',
    code: '03',
    title: 'Benchmark Gaji',
    desc: 'Estimasi gaji realistis berdasarkan pengalaman, industri, jalur karier, dan lokasi sebelum negosiasi.',
    stat: '$52K – $200K median',
    tone: 'signal',
  },
  {
    to: '/waktu',
    code: '04',
    title: 'Waktu Melamar',
    desc: 'Peta hari dan jam dengan tingkat kompetisi terendah — kapan harus melamar, kapan harus menunggu.',
    stat: 'Heatmap 7×24 jam',
    tone: 'alert',
  },
  {
    to: '/rekomendasi',
    code: '05',
    title: 'Rekomendasi Untukmu',
    desc: 'Satu wizard, satu hasil — gabungkan skill, kompetisi, gaji, dan waktu terbaik jadi rekomendasi sesuai profilmu.',
    stat: 'Rekomendasi personal',
    tone: 'signal',
  },
  {
    to: '/rekomendasi-bisnis',
    code: '06',
    title: 'Rekomendasi Bisnis',
    desc: 'Insight dan rekomendasi dari laporan riset, dikelompokkan untuk job seeker, institusi pendidikan, dan pengambil kebijakan.',
    stat: '3 pemangku kepentingan',
    tone: 'amber',
  },
];

export default function Landing() {
  const comp = data.competitivenessOverview;
  const low = comp.find((c) => c.competitiveness === 'Low');
  const totalComp = comp.reduce((s, c) => s + c.total, 0);
  const lowPct = ((low.total / totalComp) * 100).toFixed(1);

  return (
    <div className="landing">
      {/* HERO */}
      <section className="hero">
        <div className="hero__radar" aria-hidden="true">
          <div className="hero__ring hero__ring--1" />
          <div className="hero__ring hero__ring--2" />
          <div className="hero__ring hero__ring--3" />
          <div className="hero__sweep" />
          <div className="hero__blip hero__blip--1" />
          <div className="hero__blip hero__blip--2" />
          <div className="hero__blip hero__blip--3" />
        </div>

        <div className="hero__content">
          <div className="eyebrow">
            <span className="pulse-dot" />
            123.848 lowongan LinkedIn · 2023–2024
          </div>
          <h1 className="hero__title">
            Perusahaan punya<br />
            data besar.<br />
            <span className="hero__title-accent">Kamu punya ini.</span>
          </h1>
          <p className="hero__desc">
            Job seeker biasanya melamar dengan intuisi saja, sementara recruiter menyaring
            lewat data dan ATS. JobRadar membaca ulang 123 ribu lowongan LinkedIn supaya
            kamu tahu skill apa yang dicari, kapan kompetisi rendah, berapa gaji yang wajar,
            dan jam berapa sebaiknya menekan tombol "Apply".
          </p>
          <div className="hero__cta">
            <Link to="/skill" className="btn btn--primary">Mulai dari Skill →</Link>
            <Link to="/kompetitivitas" className="btn btn--ghost">Lihat Hidden Opportunity</Link>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="quickstats">
        <div className="quickstats__item">
          <span className="quickstats__value mono">{lowPct}%</span>
          <span className="quickstats__label">lowongan kompetisi rendah, tapi terlihat tinggi views-nya</span>
        </div>
        <div className="quickstats__divider" />
        <div className="quickstats__item">
          <span className="quickstats__value mono">75,9%</span>
          <span className="quickstats__label">lowongan tidak mencantumkan gaji secara transparan</span>
        </div>
        <div className="quickstats__divider" />
        <div className="quickstats__item">
          <span className="quickstats__value mono">4×</span>
          <span className="quickstats__label">lipat gaji dari Internship ke Executive level</span>
        </div>
        <div className="quickstats__divider" />
        <div className="quickstats__item">
          <span className="quickstats__value mono">7.000+</span>
          <span className="quickstats__label">lowongan baru diposting setiap hari Kamis saja</span>
        </div>
      </section>

      {/* TOOLS GRID */}
      <section className="tools">
        <div className="tools__header">
          <h2>Empat sinyal yang perlu kamu baca</h2>
          <p>Setiap tool diturunkan langsung dari analisis Apache Spark terhadap dataset asli — bukan asumsi.</p>
        </div>
        <div className="tools__grid">
          {TOOLS.map((tool) => (
            <Link to={tool.to} key={tool.to} className="tool-card">
              <div className="tool-card__top">
                <span className="tool-card__code mono">{tool.code}</span>
                <span className={`tool-card__pill tool-card__pill--${tool.tone} mono`}>{tool.stat}</span>
              </div>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
              <span className="tool-card__arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT / CONTEXT */}
      <section className="about">
        <div className="about__box card">
          <h3>Dari mana datanya?</h3>
          <p>
            Dataset bersumber dari Kaggle: <em>LinkedIn Job Postings (2023–2024)</em>, dikumpulkan oleh
            Arsh Koneru. Diproses end-to-end menggunakan Apache Spark untuk cleaning, feature engineering,
            klasifikasi kompetitivitas, dan ekstraksi skill berbasis NLP, lalu divisualisasikan ulang di sini
            sebagai tool yang bisa langsung dipakai job seeker. Proyek riset ini disusun oleh Kelompok 8,
            Teknologi Rekayasa Perangkat Lunak, Sekolah Vokasi IPB University.
          </p>
        </div>
      </section>

      <style>{`
        .landing { padding-bottom: 80px; }

        .hero {
          position: relative;
          padding: 72px 48px 56px;
          overflow: hidden;
          border-bottom: 1px solid var(--line);
        }
        .hero__content { position: relative; z-index: 2; max-width: 620px; }
        .hero__title {
          font-size: clamp(36px, 5.4vw, 64px);
          line-height: 1.05;
          margin-top: 20px;
          font-weight: 700;
        }
        .hero__title-accent { color: var(--signal); }
        .hero__desc {
          margin-top: 24px;
          font-size: 16px;
          line-height: 1.7;
          color: var(--text-dim);
          max-width: 520px;
        }
        .hero__cta {
          display: flex;
          gap: 14px;
          margin-top: 32px;
          flex-wrap: wrap;
        }

        .hero__radar {
          position: absolute;
          top: 50%;
          right: -120px;
          transform: translateY(-50%);
          width: 520px;
          height: 520px;
          z-index: 1;
        }
        .hero__ring {
          position: absolute;
          border: 1px solid var(--line);
          border-radius: 50%;
          top: 50%; left: 50%;
        }
        .hero__ring--1 { width: 160px; height: 160px; margin: -80px 0 0 -80px; }
        .hero__ring--2 { width: 320px; height: 320px; margin: -160px 0 0 -160px; }
        .hero__ring--3 { width: 480px; height: 480px; margin: -240px 0 0 -240px; }
        .hero__sweep {
          position: absolute;
          top: 50%; left: 50%;
          width: 240px; height: 240px;
          margin: -240px 0 0 -240px;
          background: conic-gradient(from 0deg, var(--signal-glow), transparent 35%);
          border-radius: 50%;
          transform-origin: bottom right;
          animation: sweep 5s linear infinite;
        }
        @keyframes sweep { to { transform: rotate(360deg); } }
        .hero__blip {
          position: absolute;
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--signal);
          box-shadow: 0 0 12px var(--signal);
        }
        .hero__blip--1 { top: 38%; left: 58%; }
        .hero__blip--2 { top: 65%; left: 40%; background: var(--amber); box-shadow: 0 0 12px var(--amber); }
        .hero__blip--3 { top: 30%; left: 35%; background: var(--alert); box-shadow: 0 0 12px var(--alert); }

        .quickstats {
          display: flex;
          padding: 32px 48px;
          border-bottom: 1px solid var(--line);
          gap: 28px;
          overflow-x: auto;
        }
        .quickstats__item {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 180px;
          flex: 1;
        }
        .quickstats__value {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 700;
          color: var(--signal);
        }
        .quickstats__label {
          font-size: 12.5px;
          color: var(--text-dim);
          line-height: 1.5;
        }
        .quickstats__divider {
          width: 1px;
          background: var(--line);
          flex-shrink: 0;
        }

        .tools { padding: 56px 48px 16px; }
        .tools__header { max-width: 560px; margin-bottom: 32px; }
        .tools__header h2 { font-size: 24px; }
        .tools__header p { color: var(--text-dim); margin-top: 10px; font-size: 14.5px; line-height: 1.6; }
        .tools__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .tool-card {
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: var(--radius);
          padding: 26px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          position: relative;
          transition: border-color 0.18s ease, transform 0.18s ease, background 0.18s ease;
        }
        .tool-card:hover {
          border-color: var(--signal-dim);
          background: var(--bg-card-hover);
          transform: translateY(-2px);
        }
        .tool-card__top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .tool-card__code { color: var(--text-faint); font-size: 12px; }
        .tool-card__pill {
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 999px;
        }
        .tool-card__pill--signal { background: var(--signal-glow); color: var(--signal); }
        .tool-card__pill--amber { background: var(--amber-glow); color: var(--amber); }
        .tool-card__pill--alert { background: var(--alert-glow); color: var(--alert); }
        .tool-card h3 { font-size: 19px; margin-top: 4px; }
        .tool-card p { font-size: 13.5px; color: var(--text-dim); line-height: 1.6; }
        .tool-card__arrow {
          margin-top: 8px;
          color: var(--signal);
          font-size: 14px;
        }

        .about { padding: 24px 48px 64px; }
        .about__box h3 { font-size: 16px; margin-bottom: 12px; }
        .about__box p { font-size: 13.5px; color: var(--text-dim); line-height: 1.7; }
        .about__box em { color: var(--text); font-style: normal; font-weight: 600; }

        @media (max-width: 880px) {
          .hero { padding: 90px 24px 40px; }
          .hero__radar { display: none; }
          .quickstats { padding: 28px 24px; flex-direction: column; }
          .quickstats__divider { display: none; }
          .tools { padding: 48px 24px 16px; }
          .tools__grid { grid-template-columns: 1fr; }
          .about { padding: 20px 24px 56px; }
        }
      `}</style>
    </div>
  );
}
