import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
type AuthFormValues = {
  name?: string;
  email: string;
  password: string;
};

export default function AuthLogin() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<AuthFormValues>({
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: typeof window !== 'undefined' ? localStorage.getItem('rememberedEmail') || '' : '',
      password: '',
    },
  });

  const password = watch('password') || '';

  const passwordStrength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return { label: 'Weak', width: '33%', color: 'bg-red-500' };
    if (score <= 4) return { label: 'Medium', width: '66%', color: 'bg-yellow-500' };
    return { label: 'Strong', width: '100%', color: 'bg-green-500' };
  }, [password]);

  const onSubmit = (data: AuthFormValues) => {
    setSuccess('');

    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      if (rememberMe) {
        localStorage.setItem('rememberMe', data.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }

      setLoading(false);
      setSuccess(mode === 'login' ? 'Login successful!' : 'Account created successfully!');
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-W3GBG flex items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-W3GNavigationBorder bg-black p-6 shadow-xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-white">{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h1>
          <p className="mt-2 text-sm text-gray-400">
            {mode === 'login' ? 'Login to continue' : 'Signup to get started'}
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-lg bg-W3GInfoBG p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-md py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-W3GButtonColor ${
              mode === 'login' ? 'bg-W3GButtonColor text-black' : 'text-gray-300'
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`rounded-md py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-W3GButtonColor ${
              mode === 'signup' ? 'bg-W3GButtonColor text-black' : 'text-gray-300'
            }`}
          >
            Signup
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {mode === 'signup' && (
            <div>
              <label htmlFor="name" className="mb-1 block text-sm text-gray-300">
                Name
              </label>
              <input
                id="name"
                aria-label="Name"
                aria-invalid={Boolean(errors.name)}
                {...register('name', {
                  validate: value =>
                    mode === 'signup' || value.trim().length >= 2 || 'Name must be at least 2 characters',
                })}
                className={`w-full rounded-lg border bg-W3GInfoBG px-4 py-3 text-white outline-none focus:ring-2 focus:ring-W3GButtonColor ${
                  errors.name ? 'border-red-500' : 'border-W3GInfoBorderBG'
                }`}
                placeholder="Enter your name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
            </div>
          )}

          <div>
            <label htmlFor="email" className="mb-1 block text-sm text-gray-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              aria-label="Email address"
              aria-invalid={Boolean(errors.email)}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: 'Enter a valid email address',
                },
              })}
              className={`w-full rounded-lg border bg-W3GInfoBG px-4 py-3 text-white outline-none focus:ring-2 focus:ring-W3GButtonColor ${
                errors.email ? 'border-red-500' : 'border-W3GInfoBorderBG'
              }`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm text-gray-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              aria-label="Password"
              aria-invalid={Boolean(errors.password)}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters',
                },
              })}
              className={`w-full rounded-lg border bg-W3GInfoBG px-4 py-3 text-white outline-none focus:ring-2 focus:ring-W3GButtonColor ${
                errors.password ? 'border-red-500' : 'border-W3GInfoBorderBG'
              }`}
              placeholder="Enter password"
            />
            {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>}

            {password && (
              <div className="mt-3">
                <div className="h-2 w-full rounded-full bg-gray-700">
                  <div
                    className={`h-2 rounded-full ${passwordStrength.color}`}
                    style={{ width: passwordStrength.width }}
                  />
                </div>
                <p className="mt-1 text-sm text-gray-400">Password strength: {passwordStrength.label}</p>
              </div>
            )}
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-300">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={e => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded accent-W3GButtonColor"
            />
            Remember me
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-W3GButtonColor py-3 font-semibold text-black transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>

          {success && (
            <p className="rounded-lg border border-green-500 bg-green-500/10 p-3 text-sm text-green-400">{success}</p>
          )}
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-W3GInfoBorderBG" />
          <span className="text-sm text-gray-500">or continue with</span>
          <div className="h-px flex-1 bg-W3GInfoBorderBG" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            className="rounded-lg border border-W3GInfoBorderBG py-3 text-white hover:bg-W3GInfoBG focus:outline-none focus:ring-2 focus:ring-W3GButtonColor"
          >
            Google
          </button>

          <button
            type="button"
            className="rounded-lg border border-W3GInfoBorderBG py-3 text-white hover:bg-W3GInfoBG focus:outline-none focus:ring-2 focus:ring-W3GButtonColor"
          >
            GitHub
          </button>
        </div>
      </section>
    </main>
  );
}
