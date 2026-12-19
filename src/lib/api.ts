import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_AUTH_URL,
});

export function getErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as { message?: string } | undefined;
    return data?.message || err.message || fallback;
  }
  if (err instanceof Error) return err.message || fallback;
  return fallback;
}

export default api;
