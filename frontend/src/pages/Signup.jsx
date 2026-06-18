import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PasswordInput from '../components/PasswordInput'
import GoogleButton from '../components/GoogleButton'
import { useAuth } from '../context/UseAuth'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
function Signup() {
  const navigate = useNavigate()
  const { signup, signInWithGoogle } = useAuth()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const nextErrors = {}

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.'
    }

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

    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Password confirmation does not match.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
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
      await signup(form.email, form.password, form.fullName)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setAuthError(error.message.replace('Firebase:', '').trim())
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignUp = async () => {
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
      title="Create your account"
      subtitle="Start a secure finance workspace with fast sign up and Google authentication."
      ctaText="Already have an account?"
      ctaLink="/login"
      ctaAction="Log in"
    >
      {authError && (
        <div className="rounded-3xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {authError}
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-slate-300">
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Jane Doe"
            className="mt-2 w-full rounded-3xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
          />
          {errors.fullName && <p className="mt-2 text-sm text-rose-300">{errors.fullName}</p>}
        </div>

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
          placeholder="Create a password"
          autoComplete="new-password"
          error={errors.password}
        />

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Repeat your password"
          autoComplete="new-password"
          error={errors.confirmPassword}
        />

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-80"
          disabled={loading}
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      

      <div className="relative py-6">
        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-700/70" />
        <div className="relative mx-auto w-fit bg-slate-950 px-4 text-sm text-slate-400">OR</div>
      </div>

      <GoogleButton onClick={handleGoogleSignUp} loading={loading}>
        Sign up with Google
      </GoogleButton>

      <div className="mt-6 text-center text-sm text-slate-500">
        <Link to="/login" className="font-medium text-slate-200 hover:text-white">
          Already have an account? Log in
        </Link>
      </div>
    </AuthLayout>
  )
}

export default Signup
