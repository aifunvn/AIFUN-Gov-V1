import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const { error } = await signIn(email, password);
    setSubmitting(false);
    if (error) {
      setError('Sai email hoac mat khau. Vui long thu lai.');
      return;
    }
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-green-600 flex flex-col justify-center px-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-sm w-full mx-auto">
        <h1 className="text-2xl font-bold text-center text-green-700 mb-1">Quan ly thon thong minh</h1>
        <p className="text-center text-gray-500 mb-6 text-sm">Dang nhap de tiep tuc</p>
        <form onSubmit={handleSubmit}>
          <Input
            label="Email dang nhap"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="vd: truongthon@email.com"
          />
          <Input
            label="Mat khau"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Nhap mat khau"
          />
          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          <Button type="submit" fullWidth disabled={submitting}>
            {submitting ? 'Dang dang nhap...' : 'Dang nhap'}
          </Button>
        </form>
      </div>
    </div>
  );
}
