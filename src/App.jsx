// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import SKPRecommendation from "./pages/SKPRecommendation";
import OrganizationView from "./pages/OrganizationView";
import MonitoringView from "./pages/MonitoringView";
import SKPDetail from "./pages/SKPDetail";
import kinAILogo from "./assets/kinAI.png"; // pastikan logo ada di /src/assets/

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
            {/* Logo + Judul */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src={kinAILogo}
                alt="KinAI Logo"
                className="h-11 w-11 sm:h-10 sm:w-10 object-contain"
              />
              <h1 className="text-lg sm:text-xl font-bold text-blue-700">
                KinAI
              </h1>
            </Link>

            {/* Tombol menu (mobile) */}
            <button
              className="sm:hidden text-gray-600 hover:text-blue-700 focus:outline-none"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {/* Icon burger */}
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>

            {/* Navigasi Desktop */}
            <nav className="hidden sm:flex gap-4">
              <Link to="/" className="text-gray-600 hover:text-blue-700">
                Dashboard
              </Link>
              <Link to="/skp" className="text-gray-600 hover:text-blue-700">
                Rekomendasi
              </Link>
              <Link
                to="/organization"
                className="text-gray-600 hover:text-blue-700"
              >
                Organisasi
              </Link>
              <Link to="/monitor" className="text-gray-600 hover:text-blue-700">
                Monitoring
              </Link>
            </nav>
          </div>

          {/* Navigasi Mobile */}
          {menuOpen && (
            <nav className="sm:hidden bg-white border-t border-gray-100">
              <div className="flex flex-col items-center gap-3 py-4">
                <Link
                  to="/"
                  className="text-gray-600 hover:text-blue-700"
                  onClick={() => setMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/skp"
                  className="text-gray-600 hover:text-blue-700"
                  onClick={() => setMenuOpen(false)}
                >
                  Rekomendasi
                </Link>
                <Link
                  to="/organization"
                  className="text-gray-600 hover:text-blue-700"
                  onClick={() => setMenuOpen(false)}
                >
                  Organisasi
                </Link>
                <Link
                  to="/monitor"
                  className="text-gray-600 hover:text-blue-700"
                  onClick={() => setMenuOpen(false)}
                >
                  Monitoring
                </Link>
              </div>
            </nav>
          )}
        </header>

        {/* Konten Utama */}
        <main className="flex-grow max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/skp" element={<SKPRecommendation />} />
            <Route path="/organization" element={<OrganizationView />} />
            <Route path="/monitor" element={<MonitoringView />} />
            <Route path="/skp-detail/:id" element={<SKPDetail />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="text-center py-4 text-sm text-gray-400">
          © 2025 KinAI — Sistem AI Kinerja ASN
        </footer>
      </div>
    </Router>
  );
}
