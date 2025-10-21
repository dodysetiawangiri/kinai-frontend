import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

const COLORS = ["#93c5fd", "#6ee7b7", "#fde68a", "#fca5a5", "#a5b4fc"];

export default function OrganisasiDashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://172.16.89.183:4000/organization");
        if (!res.ok) throw new Error("Gagal memuat data dari server");
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const total = data.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 px-2 sm:px-4 md:px-6 py-4 md:py-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8"
      >
        <h3 className="text-3xl font-bold text-blue-700 mb-2">
          Dashboard Kinerja Organisasi
        </h3>
        <p className="text-gray-500 mb-8 text-sm sm:text-base">
          Proporsi kontribusi setiap unit terhadap capaian kinerja total organisasi.
        </p>

        {loading && (
          <div className="text-center text-gray-500 animate-pulse py-10">
            Memuat data dari KinAI...
          </div>
        )}

        {error && (
          <div className="text-center text-red-500 py-10">
            ⚠️ Terjadi kesalahan: {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
            {/* Grafik Pie */}
            <div className="h-64 sm:h-72 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    outerRadius="80%"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                        stroke="#fff"
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Daftar Unit */}
            <div>
              <h2 className="text-xl font-semibold text-green-800 mb-4">
                📋 Rincian Kontribusi Unit
              </h2>
              <div className="space-y-3">
                {data.map((d, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between bg-gray-50 rounded-xl px-3 sm:px-4 py-2.5 border border-gray-100 shadow-sm hover:bg-green-50 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: COLORS[i % COLORS.length] }}
                      ></div>
                      <span className="text-gray-700 font-medium text-sm sm:text-base">
                        {d.name}
                      </span>
                    </div>
                    <span className="text-gray-800 font-semibold text-sm sm:text-base">
                      {((d.value / total) * 100).toFixed(1)}%
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 text-center text-sm text-gray-400">
          Data diambil otomatis dari JSON Server (KinAI backend prototype)
        </div>
      </motion.div>
    </div>
  );
}
