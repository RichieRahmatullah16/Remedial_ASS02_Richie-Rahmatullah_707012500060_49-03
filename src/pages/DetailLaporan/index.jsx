import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { laporanService } from '../../services/laporanService';

const DetailLaporan = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await laporanService.getById(id);
        setData(res);
      } catch (err) {
        alert('Data tidak ditemukan');
        navigate('/laporan');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  if (loading) return <div className="p-6 text-center">Memuat detail...</div>;
  if (!data) return null;

  return (
    <div className="p-8 animate-fade-in max-w-5xl mx-auto w-full">
      <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <button 
            onClick={() => navigate('/dashboard')} 
            className="flex items-center gap-2 text-xs font-bold text-primary hover:underline mb-2"
          >
            ← Kembali ke Beranda
          </button>
          <h1 className="text-2xl font-bold text-secondary">Detail Analisis Pelanggaran</h1>
          <p className="text-text-secondary text-sm">Informasi lengkap terkait laporan ID #{data.id}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate('/laporan')} className="btn btn-outline px-4 py-2 text-xs">Daftar Laporan</button>
          <button onClick={() => navigate(`/laporan/edit/${data.id}`)} className="btn btn-primary px-4 py-2 text-xs">Edit Data</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-8 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="label">Lokasi Kejadian</p>
                <p className="text-lg font-bold text-secondary">{data.lokasi}</p>
              </div>
              <div className="space-y-1">
                <p className="label">Status Pelanggaran</p>
                <div>
                  <span className={`badge badge-${data.status_pelanggaran.toLowerCase()}`}>
                    {data.status_pelanggaran}
                  </span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="label">Waktu Laporan</p>
                <p className="text-sm font-medium text-text-secondary">
                  {new Date(data.waktu_laporan).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
                </p>
              </div>
              <div className="space-y-1">
                <p className="label">Jumlah Kendaraan</p>
                <p className="text-lg font-bold text-secondary">{data.jumlah_kendaraan} Unit</p>
              </div>
              <div className="sm:col-span-2 pt-4 border-t border-border">
                <p className="label mb-2">Deskripsi Kondisi</p>
                <p className="text-text-secondary leading-relaxed bg-slate-50 p-4 rounded-lg italic">
                  "{data.deskripsi}"
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-4">
            <p className="label mb-3 text-center">Bukti Visual</p>
            {data.foto_bukti ? (
              <img 
                src={`http://localhost/smartparking_report_remed/uploads/${data.foto_bukti}`} 
                alt="Bukti" 
                className="w-full rounded-lg shadow-sm border border-border"
              />
            ) : (
              <div className="aspect-square bg-slate-50 border border-dashed border-border rounded-lg flex items-center justify-center text-text-tertiary text-xs">
                Tidak ada lampiran foto
              </div>
            )}
          </div>
          
          <div className="card p-6 bg-secondary text-white border-none">
            <h4 className="font-bold text-sm mb-2">Tindakan Lanjutan</h4>
            <p className="text-xs text-white/60 mb-4">Laporan ini telah diverifikasi dan siap untuk ditindaklanjuti oleh petugas lapangan.</p>
            <button className="w-full btn btn-primary py-3 text-xs">Proses Pelanggaran</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailLaporan;
