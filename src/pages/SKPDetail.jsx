// pages/SKPDetail.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import {
  Briefcase,
  Target,
  BarChart2,
  Calendar,
  ClipboardCheck,
  ChevronLeft,
  CheckCircle2,
} from "lucide-react";

export default function SKPDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    tujuan: "",
    indikator: "",
    target: "",
    periode: "Triwulan I",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...state,
      ...formData,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("http://172.16.89.183:4000/skp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success("✅ SKP berhasil disimpan!", {
          duration: 2000,
          position: "top-right",
        });
        setTimeout(() => navigate("/skp"), 1500);
      } else {
        toast.error("Gagal menyimpan SKP, coba lagi.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan koneksi ke server.");
    }
  };

  if (!state)
    return (
      <div className="text-center text-gray-700 py-20">
        Tidak ada data SKP. Kembali ke{" "}
        <button
          className="text-blue-600 underline hover:text-blue-800 transition"
          onClick={() => navigate("/recommendation")}
        >
          halaman rekomendasi
        </button>
        .
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 py-6 px-3 sm:py-8 sm:px-6 flex justify-center text-gray-800">
      <Toaster />
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl bg-white rounded-3xl shadow-lg border border-gray-200 p-6 sm:p-8 appearance-none"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <ClipboardCheck className="text-blue-600 w-7 h-7" />
          <h3 className="text-2xl sm:text-3xl font-bold text-blue-700">
            Formulir Detail SKP
          </h3>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Jabatan */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
              <Briefcase className="w-5 h-5 text-blue-500" />
              Jabatan
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 bg-gray-100 text-gray-800"
              defaultValue={state.level}
              readOnly
            />
          </div>

          {/* Rekomendasi */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
              <Target className="w-5 h-5 text-blue-500" />
              Rekomendasi AI
            </label>
            <textarea
              className="w-full border border-gray-300 rounded-xl px-4 py-2 bg-gray-100 text-gray-800 resize-none"
              defaultValue={state.job}
              readOnly
              rows="2"
            />
          </div>

          {/* Tujuan */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              Tujuan Kinerja
            </label>
            <input
              name="tujuan"
              value={formData.tujuan}
              onChange={handleChange}
              type="text"
              placeholder="Misal: Meningkatkan efektivitas pelayanan publik"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 text-gray-800 appearance-none"
              required
            />
          </div>

          {/* Indikator */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
              <BarChart2 className="w-5 h-5 text-purple-500" />
              Indikator Kinerja
            </label>
            <input
              name="indikator"
              value={formData.indikator}
              onChange={handleChange}
              type="text"
              placeholder="Misal: Persentase peningkatan kepuasan masyarakat"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 text-gray-800 appearance-none"
              required
            />
          </div>

          {/* Target + Periode */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                <Target className="w-5 h-5 text-pink-500" />
                Target Kuantitatif
              </label>
              <input
                name="target"
                value={formData.target}
                onChange={handleChange}
                type="number"
                placeholder="Misal: 90"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 text-gray-800 appearance-none"
                required
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                <Calendar className="w-5 h-5 text-orange-500" />
                Periode Waktu
              </label>
              <select
                name="periode"
                value={formData.periode}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 text-gray-800 bg-white appearance-none"
              >
                <option>Triwulan I</option>
                <option>Triwulan II</option>
                <option>Triwulan III</option>
                <option>Triwulan IV</option>
              </select>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={() => navigate("/skp")}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-700 transition appearance-none focus:outline-none touch-manipulation select-none"
            >
              <ChevronLeft className="w-4 h-4" />
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:opacity-90 active:opacity-100 text-white flex items-center gap-2 shadow-md transition appearance-none focus:outline-none touch-manipulation select-none"
            >
              <CheckCircle2 className="w-4 h-4" />
              Simpan SKP
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
