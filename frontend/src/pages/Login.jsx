import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PasswordInput from '../components/PasswordInput'
import GoogleButton from '../components/GoogleButton'
import { useAuth } from '../context/UseAuth'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Login() {
  const navigate = useNavigate()
  const { login, signInWithGoogle, user } = useAuth()
  const [form, setForm] = useState(() => {
  const rememberedEmail = localStorage.getItem("rememberedEmail");
  return {
    email: rememberedEmail || "",
    password: "",
    remember: !!rememberedEmail,
  };
});
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [authError, setAuthError] = useState('')

//   useEffect( () => {
//     const rememberedEmail = localStorage.getItem('rememberedEmail')
//     if (rememberedEmail) {
//         setForm((current) => ({ ...current, email: rememberedEmail, remember: true }))
//     }
//   }, [])

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  const validate = () => {
    const nextErrors = {}

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!emailPattern.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!form.password) {
      nextErrors.password = 'Password is required.'
    } else if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setAuthError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    setLoading(true)
    setAuthError('')

    try {
      await login(form.email, form.password)
      if (form.remember) {
        localStorage.setItem('rememberedEmail', form.email)
      } else {
        localStorage.removeItem('rememberedEmail')
      }
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setAuthError(error.message.replace('Firebase:', '').trim())
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setAuthError('')

    try {
      await signInWithGoogle()
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setAuthError(error.message.replace('Firebase:', '').trim())
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to manage your money, budgets, and spending insights in one place."
      ctaText="Don’t have an account?"
      ctaLink="/signup"
      ctaAction="Sign up"
    >
      {authError && (
        <div className="rounded-3xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {authError}
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-300">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="jane.doe@example.com"
            className="mt-2 w-full rounded-3xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
          />
          {errors.email && <p className="mt-2 text-sm text-rose-300">{errors.email}</p>}
        </div>

        <PasswordInput
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password}
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="inline-flex items-center gap-3 text-sm text-slate-300">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-sky-400 focus:ring-sky-400"
            />
            Remember me
          </label>
          <Link to="/signup" className="text-sm font-medium text-sky-300 transition hover:text-sky-100">
            Need an account?
          </Link>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-80"
          disabled={loading}
        >
          {loading ? 'Signing in…' : 'Log in'}
        </button>
      </form>

      <div className="relative py-6">
        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-700/70" />
        <div className="relative mx-auto w-fit bg-slate-950 px-4 text-sm text-slate-400">OR</div>
      </div>

      <GoogleButton onClick={handleGoogleSignIn} loading={loading}>
        Continue with Google
      </GoogleButton>

      <div className="mt-5 text-right text-sm text-slate-500">
        <Link to="/signup" className="font-medium text-slate-200 hover:text-white">
          Create an account
        </Link>
      </div>
    </AuthLayout>
  )
}

export default Login
