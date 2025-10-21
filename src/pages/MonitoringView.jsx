// pages/MonitoringView.jsx
import React, { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function MonitoringView() {
  const [data, setData] = useState({ progress: 0, feedback: "" });

  useEffect(() => {
    fetch("http://172.16.89.183:4000/monitoring")
      .then((res) => res.json())
      .then((res) => {
        let value = 0;
        const interval = setInterval(() => {
          value += 1;
          if (value >= res.progress) clearInterval(interval);
          setData({ progress: value, feedback: res.feedback });
        }, 20);
      })
      .catch(() =>
        setData({
          progress: 0,
          feedback: "Tidak dapat memuat data monitoring dari server.",
        })
      );
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 px-2 sm:px-4 md:px-6 py-4 md:py-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl md:rounded-3xl shadow-lg p-5 sm:p-8 border border-gray-100">
        {/* Header */}
        <h3 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-2 md:text-left">
          Monitoring Realisasi Kinerja
        </h3>
        <p className="text-gray-500 mb-6 sm:mb-8 md:text-left text-sm sm:text-base">
          Berikut adalah capaian kinerja Anda berdasarkan data analisis KinAI.
        </p>

        {/* Progress + Feedback */}
        <div className="flex flex-col items-center md:flex-row md:items-start md:justify-between gap-6 sm:gap-8">
          {/* Progress Bar */}
          <div className="w-40 sm:w-48 md:w-52 flex-shrink-0">
            <CircularProgressbar
              value={data.progress}
              text={`${data.progress}%`}
              strokeWidth={10}
              styles={buildStyles({
                textSize: "16px",
                pathColor:
                  data.progress < 50
                    ? "#f87171" // merah
                    : data.progress < 80
                    ? "#facc15" // kuning
                    : "#22c55e", // hijau
                textColor: "#374151",
                trailColor: "#e5e7eb",
              })}
            />
          </div>

          {/* Feedback Card */}
          <div className="flex-1 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-2xl p-5 sm:p-6 shadow-sm">
            <h2 className="text-base sm:text-lg font-semibold text-green-800 mb-2">
              💬 Feedback Otomatis KinAI
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              {data.feedback || "KinAI sedang memproses data Anda..."}
            </p>

            <div className="mt-4">
              {data.progress < 50 && (
                <p className="text-sm sm:text-base text-red-600 font-medium flex items-center gap-1">
                  ⚠️ Capaian Anda masih rendah, perlu peningkatan aktivitas.
                </p>
              )}
              {data.progress >= 50 && data.progress < 80 && (
                <p className="text-sm sm:text-base text-yellow-600 font-medium flex items-center gap-1">
                  ✳️ Kinerja stabil, lanjutkan dan perkuat hasil akhir.
                </p>
              )}
              {data.progress >= 80 && (
                <p className="text-sm sm:text-base text-green-600 font-medium flex items-center gap-1">
                  🌟 Kinerja sangat baik! Terus pertahankan konsistensi Anda.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-gray-400 text-xs sm:text-sm">
          Data diperbarui secara otomatis berdasarkan laporan aktivitas harian ASN.
        </div>
      </div>
    </div>
  );
}
