import React from "react";

const visions = [
  { id: 1, title: "Meningkatkan Pelayanan Publik", color: "bg-blue-200" },
  { id: 2, title: "Penguatan SDM dan Inovasi", color: "bg-green-200" },
  { id: 3, title: "Transparansi dan Akuntabilitas", color: "bg-yellow-200" },
];

export default function VisionSelection() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-semibold mb-4">Pilih Visi dan Misi RPJMD</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {visions.map(v => (
          <div key={v.id} className={`p-6 rounded-2xl shadow-md ${v.color}`}>
            <h2 className="text-lg font-semibold">{v.title}</h2>
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md">
              Pilih
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
