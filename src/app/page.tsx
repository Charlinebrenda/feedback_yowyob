'use client';

import Link from 'next/link';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';

const APPS = [
  { letter: 'Y', name: 'Yowyob' },
  { letter: 'K', name: 'KSM' },
];

const STEPS = [
  'Créez un compte ou connectez-vous',
  'Choisissez l’application et le microservice',
  'Notez et décrivez votre retour',
];

export default function HomePage() {
  const { user, ready } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-[#E4E8F4] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <Logo />
          <nav className="flex gap-2.5" aria-label="Compte">
            {ready && user ? (
              <Link
                href="/feedback"
                className="rounded-full bg-[#2A66FF] px-5 py-3 text-[15px] font-semibold text-white shadow-lg shadow-[#2A66FF]/30 hover:bg-[#1F55E6]"
              >
                Mon feedback
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full border-[1.5px] border-[#D0D6E8] bg-white px-5 py-3 text-[15px] font-semibold text-gray-900 hover:border-[#2A66FF] hover:text-[#1F4FD6]"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-[#2A66FF] px-5 py-3 text-[15px] font-semibold text-white shadow-lg shadow-[#2A66FF]/30 hover:bg-[#1F55E6]"
                >
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-6 pb-6 pt-14">
          <div className="flex min-w-[280px] flex-[1_1_460px] flex-col items-start gap-5">
            <span className="rounded-full bg-[#EEF3FF] px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-wider text-[#1F4FD6]">
              Yowyob · KSM
            </span>
            <h1 className="max-w-[14ch] text-4xl font-bold leading-[1.06] tracking-tight text-gray-900 md:text-5xl">
              Aidez-nous à améliorer Yowyob et KSM.
            </h1>
            <p className="max-w-[44ch] text-lg text-gray-500">
              Partagez vos retours sur chaque microservice : ce qui fonctionne, ce qui bloque, ce qu’on peut améliorer.
            </p>
            <Link
              href={user ? '/feedback' : '/login'}
              className="rounded-full bg-[#2A66FF] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#2A66FF]/30 hover:bg-[#1F55E6]"
            >
              Donner mon feedback
            </Link>
          </div>

          <div className="flex min-w-[280px] flex-[1_1_400px] flex-col gap-4 rounded-3xl bg-[#EEF3FF] p-7">
            {APPS.map((app) => (
              <div key={app.name} className="flex items-center gap-4 rounded-2xl border border-[#E4E8F4] bg-white p-5">
                <span
                  aria-hidden="true"
                  className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-[14px] bg-[#2A66FF] text-2xl font-bold text-white"
                >
                  {app.letter}
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-gray-900">{app.name}</h3>
                  <p className="text-sm text-gray-500">Un retour sur l’un de ses microservices ?</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto flex max-w-6xl flex-wrap gap-6 px-6 pb-16 pt-8" aria-label="Comment ça marche">
          {STEPS.map((text, i) => (
            <div key={text} className="min-w-[220px] flex-1 border-t-2 border-[#2A66FF] pt-3.5">
              <b className="text-sm text-[#1F4FD6]">{i + 1}</b>
              <p className="mt-1 font-medium text-gray-900">{text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
