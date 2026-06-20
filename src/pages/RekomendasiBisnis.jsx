import PageHeader from '../components/PageHeader.jsx';

const INSIGHTS = [
  {
    num: '01',
    title: 'Permintaan kompetensi didominasi bidang teknologi informasi',
    body: 'Information Technology adalah domain kompetensi paling sering muncul dari 213.768 entri yang dianalisis, diikuti Sales, Management, Manufacturing, dan Health Care Provider. Namun kebutuhan ini tidak seragam — Software Engineering didominasi SQL dan Java, Finance & Accounting oleh Tax dan Excel, Healthcare oleh Nursing dan Clinical.',
  },
  {
    num: '02',
    title: 'Hidden opportunity tersedia signifikan di berbagai industri',
    body: '26,76% lowongan yang punya data pelamar termasuk kategori kompetitivitas rendah — rata-rata 629 views namun hanya 28 applies. IT Services and IT Consulting memimpin dengan 737 lowongan hidden opportunity, diikuti Financial Services dan Hospitals and Health Care.',
  },
  {
    num: '03',
    title: 'Pengalaman dan lokasi berkaitan erat dengan kompensasi',
    body: 'Median gaji Executive ($200K) hampir 4× lipat dari Internship ($52K). Di luar pengalaman, lokasi geografis juga berpengaruh besar — 9 dari 10 kota dengan median gaji tertinggi berada di kawasan Silicon Valley, California.',
  },
  {
    num: '04',
    title: 'Waktu posting dan tingkat persaingan tidak selalu berbanding lurus',
    body: 'Kamis adalah hari dengan posting terbanyak, tapi bukan berarti kompetisinya rendah. Apply rate terendah justru ditemukan di Senin dan Rabu dini hari, sementara Kamis malam dan Jumat dini hari mencatat apply rate tertinggi.',
  },
];

const STAKEHOLDERS = [
  {
    code: 'A',
    audience: 'Job Seeker & Mahasiswa',
    tone: 'signal',
    points: [
      {
        title: 'Sesuaikan CV dan profil LinkedIn dengan keyword teknis spesifik',
        body: 'Setiap kategori pekerjaan punya kebutuhan keyword berbeda — SQL & Java untuk Software Engineering, Tax & Excel untuk Finance & Accounting, Nursing & Clinical untuk Healthcare. Pencantuman keyword yang tepat meningkatkan kesesuaian profil dengan kebutuhan perusahaan dan sistem ATS.',
      },
      {
        title: 'Pertimbangkan industri dengan hidden opportunity tinggi',
        body: 'IT Services and IT Consulting, Financial Services, dan Hospitals and Health Care punya jumlah lowongan berkompetitivitas rendah yang signifikan. Selain melihat jumlah views, perhatikan juga tingkat kompetitivitasnya untuk peluang yang lebih realistis.',
      },
      {
        title: 'Gunakan benchmark gaji sebagai acuan ekspektasi dan negosiasi',
        body: 'Manfaatkan data gaji berdasarkan tingkat pengalaman, kategori pekerjaan, dan lokasi sebagai referensi sebelum memasuki proses rekrutmen maupun negosiasi kompensasi — bukan menebak-nebak.',
      },
    ],
  },
  {
    code: 'B',
    audience: 'Institusi Pendidikan',
    tone: 'amber',
    points: [
      {
        title: 'Jadikan keyword teknis sebagai masukan kurikulum',
        body: 'Kebutuhan pasar kerja tidak hanya soal domain kompetensi umum, tetapi keterampilan teknis spesifik per bidang. Integrasi skill yang banyak muncul di lowongan — SQL, Python, Agile, Salesforce — ke dalam kurikulum dapat meningkatkan relevansi lulusan terhadap kebutuhan industri.',
      },
      {
        title: 'Evaluasi kesenjangan kompetensi lulusan vs kebutuhan industri',
        body: 'Data empiris dari analisis lowongan dapat menjadi cermin untuk mengukur sejauh mana kurikulum yang berjalan sudah relevan dengan tuntutan industri yang terus berkembang.',
      },
    ],
  },
  {
    code: 'C',
    audience: 'Pengambil Kebijakan Ketenagakerjaan',
    tone: 'alert',
    points: [
      {
        title: 'Pantau distribusi peluang dan kualitas kerja antar wilayah',
        body: 'Perbedaan kompensasi antar lokasi cukup signifikan, dengan konsentrasi gaji tinggi di kawasan tertentu seperti Silicon Valley. Temuan ini bisa menjadi masukan untuk memantau distribusi peluang kerja secara lebih merata antar wilayah.',
      },
      {
        title: 'Dorong transparansi informasi gaji di platform rekrutmen',
        body: 'Tingginya proporsi lowongan yang tidak mencantumkan informasi gaji (75,9%) menunjukkan pentingnya upaya peningkatan transparansi kompensasi, agar pencari kerja bisa mengambil keputusan yang lebih terinformasi.',
      },
    ],
  },
];

export default function RekomendasiBisnis() {
  return (
    <div>
      <PageHeader
        eyebrow="Insight & Rekomendasi · Laporan Kelompok 8"
        title="Apa artinya semua data ini, untuk siapa?"
        description="Empat insight utama dari analisis 123.848 lowongan LinkedIn, diterjemahkan jadi rekomendasi konkret untuk tiga pemangku kepentingan: job seeker, institusi pendidikan, dan pengambil kebijakan ketenagakerjaan."
      />

      {/* MAIN INSIGHTS */}
      <section className="section">
        <h2 className="section__title">Insight utama</h2>
        <p className="section__desc">Empat temuan yang menjadi dasar seluruh rekomendasi di bawah.</p>
        <div className="insight-grid-full">
          {INSIGHTS.map((ins) => (
            <div className="insight-card card" key={ins.num}>
              <span className="insight-card__num mono">{ins.num}</span>
              <h3>{ins.title}</h3>
              <p>{ins.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STAKEHOLDER RECOMMENDATIONS */}
      {STAKEHOLDERS.map((s, idx) => (
        <section className={`section ${idx % 2 === 0 ? 'section--alt' : ''}`} key={s.code}>
          <div className="stakeholder-head">
            <span className={`stakeholder-badge stakeholder-badge--${s.tone} mono`}>{s.code}</span>
            <h2 className="section__title" style={{ marginBottom: 0 }}>{s.audience}</h2>
          </div>
          <div className="stakeholder-points">
            {s.points.map((p, i) => (
              <div className="point-row" key={p.title}>
                <span className="point-row__rank mono">{String(i + 1).padStart(2, '0')}</span>
                <div className="point-row__body">
                  <h4>{p.title}</h4>
                  <p>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* SOURCE NOTE */}
      <section className="section section--insight">
        <div className="card insight-note">
          <p>
            <strong>Sumber:</strong> rekomendasi di halaman ini diadaptasi langsung dari bagian Insight & Rekomendasi
            laporan "Analisis Big Data LinkedIn Job Postings untuk Mengidentifikasi Strategi Optimasi Profil dan
            Peluang Karier bagi Job Seeker" — Kelompok 8, Teknologi Rekayasa Perangkat Lunak, Sekolah Vokasi IPB
            University. Untuk rekomendasi yang dipersonalisasi sesuai profilmu sendiri, kunjungi halaman{' '}
            <strong>Rekomendasi Untukmu</strong>.
          </p>
        </div>
      </section>

      <style>{`
        .insight-grid-full {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 24px;
        }
        .insight-card { position: relative; padding-top: 36px; }
        .insight-card__num {
          position: absolute;
          top: 20px;
          right: 22px;
          font-size: 12px;
          color: var(--text-faint);
        }
        .insight-card h3 { font-size: 15.5px; margin-bottom: 10px; max-width: 480px; }
        .insight-card p { font-size: 13px; color: var(--text-dim); line-height: 1.65; }

        .stakeholder-head {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 28px;
        }
        .stakeholder-badge {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 700;
          flex-shrink: 0;
        }
        .stakeholder-badge--signal { background: var(--signal-glow); color: var(--signal); }
        .stakeholder-badge--amber { background: var(--amber-glow); color: var(--amber); }
        .stakeholder-badge--alert { background: var(--alert-glow); color: var(--alert); }

        .stakeholder-points { display: flex; flex-direction: column; gap: 22px; }
        .point-row { display: flex; gap: 18px; }
        .point-row__rank { font-size: 12px; color: var(--text-faint); width: 24px; flex-shrink: 0; padding-top: 2px; }
        .point-row__body h4 { font-size: 14.5px; margin-bottom: 6px; font-weight: 600; }
        .point-row__body p { font-size: 13.5px; color: var(--text-dim); line-height: 1.65; max-width: 680px; }

        @media (max-width: 880px) {
          .insight-grid-full { grid-template-columns: 1fr; }
          .point-row { gap: 12px; }
        }
      `}</style>
    </div>
  );
}
