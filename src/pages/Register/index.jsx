import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({ nama: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Konfirmasi password tidak cocok.');
    }

    setLoading(true);
    try {
      await register({
        nama: formData.nama,
        email: formData.email,
        password: formData.password
      });
      alert('Registrasi berhasil! Silakan login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registrasi gagal. Email mungkin sudah terdaftar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="card p-8 w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary">SMARTPARKING</h1>
          <p className="text-secondary text-sm">Registrasi Akun Baru</p>
        </div>

        {error && (
          <div className="p-3 mb-4 text-xs font-medium text-danger bg-red-50 rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="text-sm font-medium">Nama Lengkap</label>
            <input 
              type="text" 
              className="input" 
              placeholder="Masukkan nama Anda"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              required
            />
          </div>
          <div className="input-group">
            <label className="text-sm font-medium">Email</label>
            <input 
              type="email" 
              className="input" 
              placeholder="nama@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="input-group">
            <label className="text-sm font-medium">Password</label>
            <input 
              type="password" 
              className="input" 
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <div className="input-group">
            <label className="text-sm font-medium">Konfirmasi Password</label>
            <input 
              type="password" 
              className="input" 
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary w-full py-3 mt-4"
            disabled={loading}
          >
            {loading ? 'Mendaftarkan...' : 'Daftar Sekarang'}
          </button>
        </form>
        
        <p className="text-center text-sm mt-8 text-secondary">
          Sudah punya akun? <a href="/login" className="font-bold" style={{ color: 'var(--primary)' }}>Login di sini</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
