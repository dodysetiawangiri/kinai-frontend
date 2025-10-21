import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function SKPRecommendation() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const navigate = useNavigate();

  // Ambil data awal dari backend
  useEffect(() => {
    fetch("http://172.16.89.183:4000/recommendations")
      .then((res) => res.json())
      .then(setData)
      .catch(() => setData([]));
  }, []);

  const handleGenerate = () => {
    setLoading(true);
    setGenerated(false);

    // Simulasi proses AI
    setTimeout(() => {
      const aiResult = [
        {
          id: 11,
          job: "Merancang indikator kinerja baru sesuai Renstra",
          level: "Eselon II",
        },
        {
          id: 12,
          job: "Mengkoordinasikan rapat monitoring capaian program",
          level: "Eselon III",
        },
        {
          id: 13,
          job: "Menyusun laporan evaluasi kegiatan triwulan I",
          level: "Staf Pelaksana",
        },
      ];
      setData(aiResult);
      setLoading(false);
      setGenerated(true);
    }, 2000);
  };

  const handleAddToSKP = (item) => {
    navigate(`/skp-detail/${item.id}`, { state: item });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 px-2 sm:px-4 md:px-6 py-4 md:py-6 flex justify-center">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-bold text-blue-700">
              🎯 Rekomendasi SKP Berdasarkan Jabatan
            </h2>
            <p className="text-gray-500 mt-1 text-sm sm:text-base">
              Hasil analisis otomatis dari dokumen RPJMD, Renstra, dan SKP.
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`px-5 py-3 rounded-xl font-semibold text-white shadow-md transition-all text-sm sm:text-base ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-teal-500 hover:opacity-90"
            }`}
          >
            {loading ? "KinAI sedang menganalisis..." : "⚙️ Generate by KinAI"}
          </button>
        </div>

        {/* Loading text */}
        {loading && (
          <div className="text-center text-gray-500 italic mt-6 animate-pulse">
            Mengolah dokumen RPJMD, Renstra, dan SKP Anda ...
          </div>
        )}

        {/* Success alert */}
        <AnimatePresence>
          {generated && !loading && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-center shadow-sm mt-4"
            >
              🎉 Rekomendasi baru berhasil dihasilkan oleh KinAI!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8">
          {data.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all p-5 sm:p-6"
            >
              <h3 className="font-semibold text-gray-800 text-base sm:text-lg mb-2">
                {item.job}
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                🧩 Level Jabatan:{" "}
                <span className="font-medium text-blue-600">{item.level}</span>
              </p>
              <button
  onClick={() => handleAddToSKP(item)}
  className="relative w-full bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600 text-white font-semibold px-5 py-2.5 sm:py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-out focus:outline-none overflow-hidden"
>
  <span className="relative z-10">Tambahkan ke SKP</span>
  <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-10 transition-opacity duration-300 rounded-xl" />
</button>


            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {!loading && data.length === 0 && (
          <div className="text-center text-gray-400 italic mt-10 text-sm sm:text-base">
            Belum ada rekomendasi yang tersedia. Tekan tombol{" "}
            <span className="text-blue-600 font-medium">Generate by KinAI</span>{" "}
            untuk memulai.
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-gray-400 text-xs sm:text-sm">
          Sistem ini membantu menyusun SKP berbasis hasil dan peran jabatan
          menggunakan AI.
        </div>
      </div>
    </div>
  );
}
