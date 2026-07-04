import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { useAuth } from '../hooks/useAuth';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signUp(email, password);
    setLoading(false);

    if (error) {
      setError(error.message || 'Unable to create an account.');
      return;
    }

    navigate('/');
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Welcome</p>
          <h1 className="text-4xl font-semibold text-white">Create your account</h1>
          <p className="text-sm text-slate-400">Start tracking habits with a premium experience.</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-3 rounded-[1.75rem] bg-slate-950/80 p-5 ring-1 ring-white/10">
            <label className="block text-sm font-medium text-slate-200">Email</label>
            <input
              type="email"
              className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <label className="block text-sm font-medium text-slate-200">Password</label>
            <input
              type="password"
              className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error ? <p className="text-sm text-rose-400">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-3xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link className="font-semibold text-white hover:text-indigo-200" to="/sign-in">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
