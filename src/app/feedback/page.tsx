'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';

// À REMPLACER par les vrais microservices de chaque application.
const APPS = {
  yowyob: { label: 'Yowyob', letter: 'Y', services: ['Microservice 1', 'Microservice 2', 'Microservice 3'] },
  ksm: { label: 'KSM', letter: 'K', services: ['Microservice 1', 'Microservice 2', 'Microservice 3'] },
} as const;
type AppId = keyof typeof APPS;

const TOPICS = ['Interface', 'Performance', 'Fiabilité', 'Fonctionnalités', 'Documentation'];
const LABELS = ['', 'Décevant', 'Moyen', 'Correct', 'Très bien', 'Excellent'];

export default function FeedbackPage() {
  const { user, token, ready, logout } = useAuth();
  const router = useRouter();

  const [app, setApp] = useState<AppId>('yowyob');
  const [service, setService] = useState<string>(APPS.yowyob.services[0]);
  const [rating, setRating] = useState(0);
  const [topics, setTopics] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  // Page protégée : sans session, retour à l'accueil
  useEffect(() => {
    if (ready && !user) router.replace('/');
  }, [ready, user, router]);

  if (!ready || !user) return null;

  const chooseApp = (id: AppId) => {
    setApp(id);
    setService(APPS[id].services[0]);
  };

  const toggleTopic = (t: string) =>
    setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return setError('Choisissez une note avant d’envoyer.');
    setError('');
    setSending(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ app, service, rating, topics, comment, user: user.email ?? user.name }),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setError('L’envoi a échoué. Réessayez.');
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setRating(0);
    setTopics([]);
    setComment('');
    setDone(false);
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const initial = user.name.trim().charAt(0).toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-[#E4E8F4] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <Logo />
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCE7FF] text-sm font-bold text-[#1F4FD6]">
              {initial}
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-gray-900">{user.name}</div>
              {user.email && <div className="hidden text-xs text-gray-500 sm:block">{user.email}</div>}
            </div>
            <button
              onClick={handleLogout}
              className="rounded-full border-[1.5px] border-[#D0D6E8] bg-white px-5 py-3 text-[15px] font-semibold text-gray-900 hover:border-[#2A66FF] hover:text-[#1F4FD6]"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-16 pt-10">
        <div className="text-[13px] font-bold uppercase tracking-widest text-[#1F4FD6]">Feedback</div>
        <h1 className="mt-1.5 text-4xl font-bold tracking-tight text-gray-900">Votre avis compte</h1>
        <p className="mt-1.5 max-w-[56ch] text-gray-500">
          Dites-nous ce que vous pensez de Yowyob ou de KSM, microservice par microservice.
        </p>

        {done ? (
          <div className="mt-7 rounded-2xl border border-[#E4E8F4] p-10 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#2A66FF] text-3xl text-white">
              ✓
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Merci pour votre avis !</h2>
            <p className="mb-5 mt-1.5 text-gray-500">
              Votre feedback sur {APPS[app].label} · {service} a bien été envoyé.
            </p>
            <button
              onClick={reset}
              className="rounded-full bg-[#2A66FF] px-6 py-3 font-semibold text-white shadow-lg shadow-[#2A66FF]/30 hover:bg-[#1F55E6]"
            >
              Donner un autre avis
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-6 rounded-2xl border border-[#E4E8F4] p-7">
            <div className="flex flex-col gap-2">
              <span className="text-[15px] font-semibold text-gray-900">Application</span>
              <div className="flex flex-wrap gap-3">
                {(Object.keys(APPS) as AppId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={app === id}
                    onClick={() => chooseApp(id)}
                    className={`flex min-w-[200px] flex-1 items-center gap-3 rounded-xl border-[1.5px] px-4 py-3.5 text-left ${
                      app === id ? 'border-[#2A66FF] bg-[#EEF3FF]' : 'border-[#D0D6E8] bg-white hover:border-[#2A66FF]'
                    }`}
                  >
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-[10px] bg-[#2A66FF] text-lg font-bold text-white">
                      {APPS[id].letter}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[15px] font-semibold text-gray-900">{APPS[id].label}</span>
                      <span className="text-[13px] text-gray-500">Application</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="service" className="text-[15px] font-semibold text-gray-900">
                Microservice concerné
              </label>
              <select
                id="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="min-h-[46px] w-full rounded-[10px] border-[1.5px] border-[#D0D6E8] bg-white px-3 py-2.5 outline-none focus:border-[#2A66FF] focus:ring-4 focus:ring-[#DCE7FF]"
              >
                {APPS[app].services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[15px] font-semibold text-gray-900">Votre note</span>
              <div className="flex items-center gap-0.5" role="radiogroup" aria-label="Note de 1 à 5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n} sur 5`}
                    onClick={() => setRating(n)}
                    className="flex h-11 w-11 items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      className={`h-8 w-8 transition hover:scale-110 ${
                        n <= rating ? 'fill-[#2A66FF] stroke-[#2A66FF]' : 'fill-none stroke-[#8A94AD]'
                      }`}
                    >
                      <path d="M12 2l3.1 6.6 6.9 1-5 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-4.9 6.9-1z" />
                    </svg>
                  </button>
                ))}
                {rating > 0 && <span className="ml-2 text-sm text-gray-500">{LABELS[rating]}</span>}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[15px] font-semibold text-gray-900">Sujets concernés</span>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={topics.includes(t)}
                    onClick={() => toggleTopic(t)}
                    className={`min-h-[44px] rounded-full border-[1.5px] px-4 text-sm ${
                      topics.includes(t)
                        ? 'border-[#2A66FF] bg-[#EEF3FF] font-semibold text-[#1F4FD6]'
                        : 'border-[#D0D6E8] bg-white font-medium text-gray-900 hover:border-[#2A66FF]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="comment" className="text-[15px] font-semibold text-gray-900">
                Commentaire
              </label>
              <textarea
                id="comment"
                value={comment}
                maxLength={2000}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Dites-nous ce qui fonctionne bien ou ce qu’on peut améliorer…"
                className="min-h-[120px] w-full resize-y rounded-[10px] border-[1.5px] border-[#D0D6E8] px-3 py-3 leading-relaxed outline-none focus:border-[#2A66FF] focus:ring-4 focus:ring-[#DCE7FF]"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-full bg-[#2A66FF] py-3.5 text-base font-semibold text-white shadow-lg shadow-[#2A66FF]/30 hover:bg-[#1F55E6] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? 'Envoi…' : 'Envoyer mon feedback'}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
