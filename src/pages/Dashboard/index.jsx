import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { laporanService } from '../../services/laporanService';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, ringan: 0, sedang: 0, berat: 0 });
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await laporanService.getAll();
        const total = data.length;
        const ringan = data.filter(r => r.status_pelanggaran === 'Ringan').length;
        const sedang = data.filter(r => r.status_pelanggaran === 'Sedang').length;
        const berat = data.filter(r => r.status_pelanggaran === 'Berat').length;

        setStats({ total, ringan, sedang, berat });
        setRecentReports(data.slice(0, 5));
      } catch (error) {
        console.error('Gagal mengambil data dashboard', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-primary font-bold animate-pulse text-lg">Memuat data dashboard...</div>
    </div>
  );

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto w-full">
      <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Dashboard Ringkasan</h1>
          <p className="text-text-secondary text-sm">Selamat datang kembali, {user?.nama || 'Operator'}. Berikut ringkasan hari ini.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg border border-border shadow-sm">
          <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
          <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">Sistem Aktif</span>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Laporan', value: stats.total, color: 'var(--primary)' },
          { label: 'Status Ringan', value: stats.ringan, color: 'var(--success)' },
          { label: 'Status Sedang', value: stats.sedang, color: 'var(--warning)' },
          { label: 'Status Berat', value: stats.berat, color: 'var(--danger)' },
        ].map((stat, i) => (
          <div key={i} className="card p-6 border-l-4" style={{ borderColor: stat.color }}>
            <p className="text-xs font-bold text-text-tertiary uppercase tracking-wider mb-2">{stat.label}</p>
            <h3 className="text-3xl font-bold text-secondary">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Activity Table */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-secondary">Laporan Terbaru</h2>
          <Link to="/laporan" className="text-sm font-bold text-primary hover:underline">Lihat Semua →</Link>
        </div>

        <div className="monitoring-table-container">
          <table className="monitoring-table">
            <thead>
              <tr>
                <th>Lokasi</th>
                <th>Waktu</th>
                <th>Volume</th>
                <th>Status</th>
                <th className="text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.length > 0 ? recentReports.map((report) => (
                <tr key={report.id}>
                  <td>
                    <div className="font-bold text-secondary">{report.lokasi}</div>
                    <div className="text-[10px] text-text-tertiary uppercase font-bold">Wilayah Terdata</div>
                  </td>
                  <td>
                    <div className="text-sm font-medium">
                      {new Date(report.waktu_laporan).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </div>
                    <div className="text-[10px] text-text-tertiary">
                      {new Date(report.waktu_laporan).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </td>
                  <td>
                    <span className="font-bold text-secondary">{report.jumlah_kendaraan}</span>
                    <span className="text-[10px] ml-1 text-text-tertiary font-bold uppercase">Unit</span>
                  </td>
                  <td>
                    <span className={`badge badge-${report.status_pelanggaran.toLowerCase()}`}>
                      {report.status_pelanggaran}
                    </span>
                  </td>
                  <td className="text-right">
                    <Link to={`/laporan/detail/${report.id}`} className="btn btn-outline py-1.5 px-3 text-xs">
                      Detail
                    </Link>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="text-center py-20 text-text-tertiary">
                    Belum ada data laporan terbaru.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
