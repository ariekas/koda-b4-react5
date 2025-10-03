import React, { useState } from 'react';
import {Input} from "../components/Input"

export  function HomePage() {
  const [formData, setFormData] = useState({});
  const [submittedData, setSubmittedData] = useState([]);
  const [showData, setShowData] = useState(false);

  const register = (name) => ({
    name,
    onChange: (e) => {
      const value = e.target.type === 'checkbox' 
        ? (formData[name] || []).includes(e.target.value)
          ? (formData[name] || []).filter(v => v !== e.target.value)
          : [...(formData[name] || []), e.target.value]
        : e.target.value;
      
      setFormData(prev => ({ ...prev, [name]: value }));
    }

  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(prev => [...prev, { ...formData, id: Date.now() }]);
    alert("Data berhasil disimpan!");
    handleReset();
  };

  const handleReset = () => {
    setFormData({});
    document.querySelectorAll('input').forEach(input => {
      if (input.type === 'checkbox' || input.type === 'radio') {
        input.checked = false;
      } else {
        input.value = '';
      }
    });
  };

  if (showData) {
    return (
      <div className="min-h-screen bg-purple-50 py-4 px-4 sm:py-8">
  <div className="max-w-5xl mx-auto">
    <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-normal text-gray-800">Data Submitted</h2>
        <button
          onClick={() => setShowData(false)}
          className="text-purple-600 hover:text-purple-700 text-sm font-medium"
        >
          ← Kembali ke Form
        </button>
      </div>

      {submittedData.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          Belum ada data yang disubmit
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-purple-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">No</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Nama</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Umur</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Jenis Kelamin</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Perokok</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Rokok</th>
              </tr>
            </thead>
            <tbody>
              {submittedData.map((data, index) => (
                <tr key={data.id} className="border-t">
                  <td className="px-4 py-2 text-sm text-gray-700">{index + 1}</td>
                  <td className="px-4 py-2 text-sm text-gray-700">{data.name || '-'}</td>
                  <td className="px-4 py-2 text-sm text-gray-700">{data.age || '-'}</td>
                  <td className="px-4 py-2 text-sm text-gray-700">{data.gender || '-'}</td>
                  <td className="px-4 py-2 text-sm text-gray-700">{data.smoker || '-'}</td>
                  <td className="px-4 py-2 text-sm text-gray-700">
                    {Array.isArray(data.cigarettes) ? data.cigarettes.join(', ') : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
</div>

    );
  }

  return (
    <div className="min-h-screen bg-purple-50 py-4 px-4 sm:py-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-t-lg border-t-8 border-purple-600 p-6 sm:p-8 shadow-sm">
          <h1 className="text-3xl font-normal text-gray-800 mb-2">Survey Form</h1>
          <p className="text-sm text-gray-600">Silakan isi form di bawah ini dengan lengkap</p>
        </div>
        <div className="bg-white mt-3 rounded-lg shadow-sm">
          <div className="p-6 sm:p-8 border-b border-gray-200">
            <label htmlFor="name" className="block text-sm font-normal text-gray-800 mb-4">
              Siapa nama anda? <span className="text-red-500">*</span>
            </label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Jawaban Anda"
              register={register}
            />
          </div>
          <div className="p-6 sm:p-8 border-b border-gray-200">
            <label htmlFor="age" className="block text-sm font-normal text-gray-800 mb-4">
              Berapa umur anda? <span className="text-red-500">*</span>
            </label>
            <Input
              id="age"
              name="age"
              type="number"
              placeholder="Jawaban Anda"
              register={register}
            />
          </div>
          <div className="p-6 sm:p-8 border-b border-gray-200">
            <p className="text-sm font-normal text-gray-800 mb-4">
              Apa jenis kelamin anda? <span className="text-red-500">*</span>
            </p>
            <div className="space-y-2">
              <Input
                label="Laki-laki"
                id="gender-male"
                name="gender"
                type="radio"
                value="Laki-laki"
                register={register}
              />
              <Input
                label="Perempuan"
                id="gender-female"
                name="gender"
                type="radio"
                value="Perempuan"
                register={register}
              />
            </div>
          </div>
          <div className="p-6 sm:p-8 border-b border-gray-200">
            <p className="text-sm font-normal text-gray-800 mb-4">
              Apakah anda perokok? <span className="text-red-500">*</span>
            </p>
            <div className="space-y-2">
              <Input
                label="Ya"
                id="smoker-yes"
                name="smoker"
                type="radio"
                value="Ya"
                register={register}
              />
              <Input
                label="Tidak"
                id="smoker-no"
                name="smoker"
                type="radio"
                value="Tidak"
                register={register}
              />
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-sm font-normal text-gray-800 mb-4">
              Jika anda perokok, rokok apa yang pernah anda coba?
            </p>
            <div className="space-y-2">
              {["Gudang Garam Filter", "Lucky Strike", "Marlboro", "Esse"].map(
                (cigarette) => (
                  <Input
                    key={cigarette}
                    label={cigarette}
                    id={cigarette}
                    name="cigarettes"
                    type="checkbox"
                    value={cigarette}
                    register={register}
                  />
                )
              )}
            </div>
          </div>
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="flex gap-2">
              <button
                onClick={handleSubmit}
                className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 text-sm font-medium transition-colors"
              >
                Kirim
              </button>
              <button
                onClick={handleReset}
                className="text-purple-600 px-4 py-2 rounded hover:bg-purple-50 text-sm font-medium transition-colors"
              >
                Hapus form
              </button>
            </div>
            <button
              onClick={() => setShowData(true)}
              className="text-purple-600 hover:text-purple-700 text-sm font-medium underline"
            >
              Lihat Data ({submittedData.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}