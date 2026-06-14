import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { laporanService } from '../../services/laporanService';

const EditLaporan = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({
    lokasi: '',
    waktu_laporan: '',
    jumlah_kendaraan: '',
    deskripsi: '',
    foto_bukti: null
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await laporanService.getById(id);
        setFormData({
          lokasi: res.lokasi,
          waktu_laporan: res.waktu_laporan.replace(' ', 'T'),
          jumlah_kendaraan: res.jumlah_kendaraan,
          deskripsi: res.deskripsi,
          foto_bukti: null
        });
        if (res.foto_bukti) {
          setPreview(`http://localhost/smartparking_report_remed/uploads/${res.foto_bukti}`);
        }
      } catch (err) {
        alert('Gagal mengambil data');
        navigate('/laporan');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, foto_bukti: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);

    const data = new FormData();
    data.append('lokasi', formData.lokasi);
    data.append('waktu_laporan', formData.waktu_laporan);
    data.append('jumlah_kendaraan', formData.jumlah_kendaraan);
    data.append('deskripsi', formData.deskripsi);
    if (formData.foto_bukti) {
      data.append('foto_bukti', formData.foto_bukti);
    }

    try {
      await laporanService.update(id, data);
      alert('Laporan berhasil diperbarui!');
      navigate('/laporan');
    } catch (error) {
      alert('Gagal memperbarui laporan.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) return <div className="p-6 text-center">Memuat data...</div>;

  return (
    <div className="p-8 animate-fade-in max-w-4xl mx-auto w-full">
      <header className="mb-8">
        <button 
          onClick={() => navigate('/laporan')} 
          className="flex items-center gap-2 text-xs font-bold text-primary hover:underline mb-2"
        >
          ← Kembali ke Data Laporan
        </button>
        <h1 className="text-2xl font-bold text-secondary">Ubah Data Laporan</h1>
        <p className="text-text-secondary text-sm">Perbarui informasi detail terkait temuan pelanggaran di lapangan.</p>
      </header>

      <div className="card p-8 bg-white shadow-sm border-border">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="input-group">
              <label className="label">Lokasi Kejadian</label>
              <input 
                type="text" className="input" placeholder="Masukkan lokasi"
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
            </div>

            <div className="input-group">
              <label className="label">Ganti Bukti Foto (Opsional)</label>
              <input 
                type="file" className="input" accept="image/*"
                onChange={handleFileChange}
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
              <p className="label mb-3">Foto Saat Ini / Pratinjau Baru</p>
              <div className="w-full max-w-sm rounded-lg overflow-hidden border border-border shadow-sm">
                <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 pt-6 border-t border-border">
            <button type="submit" className="btn btn-primary px-8 py-2.5" disabled={submitLoading}>
              {submitLoading ? 'Memperbarui...' : 'Simpan Perubahan'}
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

export default EditLaporan;
