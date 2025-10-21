// pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Target, BarChart3, Activity } from "lucide-react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const user = {
    name: "Andi Pratama",
    jabatan: "Analis Kebijakan Madya",
    unit: "Bagian Perencanaan",
  };

  const cards = [
    {
      title: "Pekerjaan Direkomendasikan",
      value: 5,
      icon: <Briefcase className="w-6 h-6 text-blue-600" />,
      color: "from-blue-100 to-blue-50 border-blue-200",
    },
    {
      title: "Target Aktif",
      value: 3,
      icon: <Target className="w-6 h-6 text-green-600" />,
      color: "from-green-100 to-green-50 border-green-200",
    },
    {
      title: "Capaian (%)",
      value: "78%",
      icon: <BarChart3 className="w-6 h-6 text-yellow-600" />,
      color: "from-yellow-100 to-yellow-50 border-yellow-200",
    },
  ];

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://172.16.89.183:4000/recommendations")
      .then((res) => res.json())
      .then((data) => {
        setRecommendations(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const data = [
    { bulan: "Jan", capaian: 65 },
    { bulan: "Feb", capaian: 72 },
    { bulan: "Mar", capaian: 78 },
    { bulan: "Apr", capaian: 80 },
    { bulan: "Mei", capaian: 83 },
    { bulan: "Jun", capaian: 85 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 px-3 sm:px-5 md:px-10 py-4 md:py-8 text-gray-800">
      {/* Header User Info */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-4 sm:p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-1">
          Selamat Datang, {user.name.split(" ")[0]} 👋
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Jabatan: {user.jabatan}
        </p>
        <p className="text-gray-600 mb-3 text-sm sm:text-base">
          Unit: {user.unit}
        </p>

        <div className="flex items-start sm:items-center gap-2 sm:gap-3 mt-3 bg-blue-50 text-blue-700 p-3 rounded-xl border border-blue-100">
          <Activity className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <span className="text-xs sm:text-sm leading-snug">
            KinAI terus mempelajari data kinerja Anda dan memperbarui rekomendasi
            secara otomatis.
          </span>
        </div>
      </motion.div>

      {/* Statistik Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2, duration: 0.4 }}
            whileHover={{ scale: 1.04 }}
            className={`p-4 sm:p-6 rounded-xl shadow-md bg-gradient-to-br ${card.color} border transition cursor-pointer`}
          >
            <div className="flex items-center justify-center mb-2">{card.icon}</div>
            <h3 className="font-semibold text-gray-700 text-center text-sm sm:text-base">
              {card.title}
            </h3>
            <p className="text-2xl sm:text-3xl font-bold text-center mt-1 sm:mt-2">
              {card.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Grafik Tren */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 sm:mt-10 bg-white rounded-2xl shadow-lg border border-gray-200 p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-blue-700 mb-3 flex items-center gap-2">
          📈 Tren Capaian Kinerja
        </h3>

        <div className="w-full h-56 sm:h-72 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 10, left: -5, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="bulan" stroke="#374151" fontSize={12} />
              <YAxis stroke="#374151" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#f9fafb",
                  border: "1px solid #d1d5db",
                  borderRadius: "10px",
                  fontSize: "0.85rem",
                }}
              />
              <Line
                type="monotone"
                dataKey="capaian"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 5, fill: "#3b82f6" }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Rekomendasi AI */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mt-8 sm:mt-10 bg-white rounded-2xl shadow-lg border border-gray-200 p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-blue-700 mb-4 flex items-center gap-2">
          🤖 Rekomendasi Terbaru dari KinAI
        </h3>

        {loading ? (
          <div className="text-center text-gray-500 italic animate-pulse">
            KinAI sedang mengambil data rekomendasi...
          </div>
        ) : recommendations.length === 0 ? (
          <div className="text-center text-gray-400">
            Belum ada rekomendasi terbaru.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {recommendations.slice(0, 6).map((rec) => (
              <motion.div
                key={rec.id}
                whileHover={{ scale: 1.02 }}
                className="border border-blue-100 rounded-xl p-3 sm:p-4 bg-blue-50 shadow-sm"
              >
                <h4 className="font-semibold text-blue-800 text-sm sm:text-base leading-snug">
                  {rec.job}
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Level: {rec.level}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
