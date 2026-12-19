'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/api';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      router.push('/feedback');
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Erreur lors de l’inscription'));
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border-[1.5px] border-[#D0D6E8] px-3 py-2.5 outline-none focus:border-[#2A66FF] focus:ring-4 focus:ring-[#DCE7FF]';

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#EEF3FF] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Sign up</h1>
          <p className="mt-2 text-gray-500">Créez votre compte pour donner votre feedback</p>
        </div>

        {error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-semibold text-gray-700">
              Nom
            </label>
            <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold text-gray-700">
              Email
            </label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold text-gray-700">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#2A66FF] py-3 font-semibold text-white shadow-lg shadow-[#2A66FF]/30 hover:bg-[#1F55E6] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Création…' : 'Sign up'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Déjà un compte ?{' '}
          <Link href="/login" className="font-semibold text-[#1F4FD6] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
