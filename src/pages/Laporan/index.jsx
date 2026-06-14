import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { laporanService } from '../../services/laporanService';

const Laporan = () => {
  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLaporan = async () => {
    try {
      const data = await laporanService.getAll();
      setLaporan(data);
    } catch (error) {
      console.error('Gagal mengambil data laporan', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus laporan ini? Data dan foto akan dihapus permanen.')) {
      try {
        await laporanService.delete(id);
        fetchLaporan();
      } catch (error) {
        alert('Gagal menghapus laporan.');
      }
    }
  };

  if (loading) return <div className="p-6">Memuat daftar laporan...</div>;

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Data Laporan Pelanggaran</h1>
          <p className="text-text-secondary text-sm">Kelola seluruh catatan pelanggaran parkir liar.</p>
        </div>
        <Link to="/laporan/tambah" className="btn btn-primary">
          <span>+ Tambah Laporan</span>
        </Link>
      </div>

      <div className="monitoring-table-container shadow-sm">
        <table className="monitoring-table">
          <thead>
            <tr>
              <th>Lokasi</th>
              <th>Waktu Laporan</th>
              <th>Jumlah</th>
              <th>Status</th>
              <th>Foto Bukti</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {laporan.length > 0 ? laporan.map((item) => (
              <tr key={item.id}>
                <td className="font-bold text-secondary">{item.lokasi}</td>
                <td>
                  <div className="text-sm">{new Date(item.waktu_laporan).toLocaleDateString('id-ID')}</div>
                  <div className="text-[10px] text-text-tertiary">{new Date(item.waktu_laporan).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
                </td>
                <td>
                  <span className="font-bold text-secondary">{item.jumlah_kendaraan}</span>
                  <span className="text-[10px] ml-1 text-text-tertiary font-bold uppercase">Unit</span>
                </td>
                <td>
                  <span className={`badge badge-${item.status_pelanggaran.toLowerCase()}`}>
                    {item.status_pelanggaran}
                  </span>
                </td>
                <td>
                  {item.foto_bukti ? (
                    <a 
                      href={`http://localhost/smartparking_report_remed/uploads/${item.foto_bukti}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      Lihat Gambar
                    </a>
                  ) : (
                    <span className="text-xs text-text-tertiary italic">No Photo</span>
                  )}
                </td>
                <td className="text-right">
                  <div className="flex justify-end gap-1">
                    <Link 
                      to={`/laporan/detail/${item.id}`}
                      className="p-2 text-primary hover:bg-primary-light rounded transition-colors"
                      title="Detail"
                    >
                      👁️
                    </Link>
                    <Link 
                      to={`/laporan/edit/${item.id}`}
                      className="p-2 text-warning hover:bg-warning-light rounded transition-colors"
                      title="Edit"
                    >
                      ✏️
                    </Link>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-danger hover:bg-danger-light rounded transition-colors"
                      title="Hapus"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" className="text-center py-20 text-text-tertiary">
                  Belum ada data laporan tersedia.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Laporan;
