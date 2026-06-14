import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { laporanService } from '../../services/laporanService';

const TambahLaporan = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({
    lokasi: '',
    waktu_laporan: '',
    jumlah_kendaraan: '',
    deskripsi: '',
    foto_bukti: null
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, foto_bukti: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append('lokasi', formData.lokasi);
    data.append('waktu_laporan', formData.waktu_laporan);
    data.append('jumlah_kendaraan', formData.jumlah_kendaraan);
    data.append('deskripsi', formData.deskripsi);
    if (formData.foto_bukti) {
      data.append('foto_bukti', formData.foto_bukti);
    }

    try {
      await laporanService.create(data);
      alert('Laporan berhasil disimpan!');
      navigate('/laporan');
    } catch (error) {
      alert('Gagal menyimpan laporan. Pastikan semua input valid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 animate-fade-in max-w-4xl mx-auto w-full">
      <header className="mb-8">
        <button 
          onClick={() => navigate('/laporan')} 
          className="flex items-center gap-2 text-xs font-bold text-primary hover:underline mb-2"
        >
          ← Kembali ke Data Laporan
        </button>
        <h1 className="text-2xl font-bold text-secondary">Buat Laporan Pelanggaran</h1>
        <p className="text-text-secondary text-sm">Catat detail temuan pelanggaran parkir liar di lapangan.</p>
      </header>

      <div className="card p-8 bg-white shadow-sm border-border">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="input-group">
              <label className="label">Lokasi Kejadian</label>
              <input 
                type="text" className="input" placeholder="Contoh: Area Pasar Baleendah"
                required value={formData.lokasi}
                onChange={(e) => setFormData({...formData, lokasi: e.target.value})}
              />
            </div>

            <div className="input-group">
              <label className="label">Waktu Pengamatan</label>
              <input 
                type="datetime-local" className="input"
                required value={formData.waktu_laporan}
                onChange={(e) => setFormData({...formData, waktu_laporan: e.target.value})}
              />
            </div>

            <div className="input-group">
              <label className="label">Jumlah Kendaraan (Unit)</label>
              <input 
                type="number" className="input" placeholder="Masukkan angka"
                required value={formData.jumlah_kendaraan}
                onChange={(e) => setFormData({...formData, jumlah_kendaraan: e.target.value})}
              />
              <p className="text-[10px] text-text-tertiary font-medium mt-1 italic">
                * Kategori pelanggaran akan dihitung otomatis oleh sistem.
              </p>
            </div>

            <div className="input-group">
              <label className="label">Unggah Bukti Foto</label>
              <input 
                type="file" className="input" accept="image/*"
                onChange={handleFileChange} required
              />
            </div>

            <div className="md:col-span-2 input-group">
              <label className="label">Deskripsi & Catatan Lapangan</label>
              <textarea 
                className="input min-h-[120px] py-3" placeholder="Jelaskan kondisi detail di lokasi..."
                required value={formData.deskripsi}
                onChange={(e) => setFormData({...formData, deskripsi: e.target.value})}
              ></textarea>
            </div>
          </div>

          {preview && (
            <div className="pt-4 animate-fade-in">
              <p className="label mb-3">Pratinjau Foto Bukti</p>
              <div className="w-full max-w-sm rounded-lg overflow-hidden border border-border shadow-sm">
                <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 pt-6 border-t border-border">
            <button type="submit" className="btn btn-primary px-8 py-2.5" disabled={loading}>
              {loading ? 'Menyimpan...' : 'Simpan Laporan'}
            </button>
            <button type="button" onClick={() => navigate('/laporan')} className="btn btn-outline px-6 py-2.5">
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TambahLaporan;
