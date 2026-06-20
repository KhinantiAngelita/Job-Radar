import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Landing from './pages/Landing.jsx';
import Skill from './pages/Skill.jsx';
import Kompetitivitas from './pages/Kompetitivitas.jsx';
import Gaji from './pages/Gaji.jsx';
import Waktu from './pages/Waktu.jsx';
import Rekomendasi from './pages/Rekomendasi.jsx';
import RekomendasiBisnis from './pages/RekomendasiBisnis.jsx';

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="layout__main">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/skill" element={<Skill />} />
          <Route path="/kompetitivitas" element={<Kompetitivitas />} />
          <Route path="/gaji" element={<Gaji />} />
          <Route path="/waktu" element={<Waktu />} />
          <Route path="/rekomendasi" element={<Rekomendasi />} />
          <Route path="/rekomendasi-bisnis" element={<RekomendasiBisnis />} />
        </Routes>
      </main>

      <style>{`
        .layout {
          display: flex;
          min-height: 100vh;
        }
        .layout__main {
          flex: 1;
          margin-left: var(--sidebar-w);
          min-width: 0;
        }
        @media (max-width: 880px) {
          .layout__main {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
}
