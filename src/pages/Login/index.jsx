import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();

  // Jika sudah ada user, langsung ke dashboard (hanya sekali saat mount atau user berubah)
  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitLoading(true);

    try {
      await login(formData);
      // Navigasi dilakukan oleh useEffect di atas setelah state user terupdate
    } catch (err) {
      setError(err.response?.data?.message || 'Login gagal. Periksa kembali email dan password Anda.');
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-primary font-bold animate-pulse text-lg">SMARTPARKING...</div>
      </div>
    );
  }

  // Jika sudah login, jangan tampilkan form login
  if (user) return null;

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="card p-10 w-full max-w-md animate-fade-in shadow-xl border-none">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-3xl shadow-primary mx-auto mb-4">🅿️</div>
          <h1 className="text-2xl font-black text-secondary tracking-tight">SMART<span className="text-primary">PARKING</span></h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1">Kabupaten Bandung Report System</p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-secondary">Selamat Datang</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Silakan masuk untuk akses Command Center.</p>       
        </div>

        {error && (
          <div className="p-4 mb-6 text-xs font-bold text-danger bg-danger-light rounded-xl border border-danger/20 animate-scale-in"> 
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="input-group m-0">
            <label className="label">Email Institusi</label>
            <input
              type="email"
              className="input"
              placeholder="nama@bandungkab.go.id"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="input-group m-0">
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full py-4 mt-2 text-base shadow-primary"
            disabled={submitLoading}
          >
            {submitLoading ? 'Authenticating...' : 'Masuk ke Dashboard'}
          </button>
        </form>

        <p className="text-center text-sm mt-10 text-slate-500 font-medium">
          Belum punya akses? <Link to="/register" className="font-bold text-primary hover:underline">Hubungi Admin / Daftar</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
