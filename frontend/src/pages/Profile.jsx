import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/UseAuth'

const currencyOptions = ['USD', 'EUR', 'GBP', 'INR']
const themeOptions = ['System', 'Light', 'Dark']

function Profile() {
  const { user, changePassword, logout } = useAuth()
  const navigate = useNavigate()
  const [currency, setCurrency] = useState(() => localStorage.getItem('profileCurrency') || 'USD')
  const [theme, setTheme] = useState(() => localStorage.getItem('profileTheme') || 'System')
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const handlePasswordChange = (event) => {
    const { name, value } = event.target
    setPasswordForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setStatusMessage('')
  }

  const validatePasswordForm = () => {
    const nextErrors = {}
    if (!passwordForm.currentPassword) {
      nextErrors.currentPassword = 'Current password is required.'
    }
    if (!passwordForm.newPassword) {
      nextErrors.newPassword = 'New password is required.'
    } else if (passwordForm.newPassword.length < 8) {
      nextErrors.newPassword = 'New password must be at least 8 characters.'
    }
    if (passwordForm.confirmPassword !== passwordForm.newPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handlePasswordSubmit = async (event) => {
    event.preventDefault()
    if (!validatePasswordForm()) {
      return
    }

    setLoading(true)
    setStatusMessage('')
    try {
      const result = await changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      })
      setStatusMessage(result.message || 'Password updated successfully.')
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (error) {
      setStatusMessage(error.message || 'Unable to update password.')
    } finally {
      setLoading(false)
    }
  }

  const handleCurrencyChange = (event) => {
    const next = event.target.value
    setCurrency(next)
    localStorage.setItem('profileCurrency', next)
  }

  const handleThemeChange = (event) => {
    const next = event.target.value
    setTheme(next)
    localStorage.setItem('profileTheme', next)
  }

  const downloadCSV = () => {
    const rows = [
      ['Date', 'Category', 'Amount', 'Note'],
      ['2026-06-15', 'Groceries', '52.30', 'Weekly shop'],
      ['2026-06-14', 'Transport', '12.00', 'Taxi ride'],
      ['2026-06-12', 'Bills', '89.99', 'Electricity'],
    ]
    const csvContent = rows.map((row) => row.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'expense-export.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const downloadPDF = () => {
    const pdfContent = `Expense Tracker Export\n\nName: ${user?.displayName || ''}\nEmail: ${user?.email || ''}\nCurrency: ${currency}\nTheme: ${theme}\n\nSummary:\n- Groceries: 52.30\n- Transport: 12.00\n- Bills: 89.99\n`
    const blob = new Blob([pdfContent], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'expense-summary.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Profile</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Your account</h1>
            <p className="mt-2 max-w-2xl text-slate-400">Manage personal details, security settings, and account exports in one place.</p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="rounded-3xl border border-slate-700/80 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
            >
              Back to dashboard
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-3xl bg-rose-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-400"
            >
              Log out
            </button>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.25fr_0.9fr]">
          <section className="rounded-4xl border border-slate-800/70 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30">
            <h2 className="text-lg font-semibold text-white">Personal Information</h2>
            <div className="mt-6 space-y-6">
              <div className="flex flex-col gap-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-3xl bg-slate-800">
                    {user?.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || 'Avatar'} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-2xl text-slate-400">{user?.displayName?.[0] || user?.email?.[0] || 'U'}</span>
                    )}
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Profile photo</p>
                    <p className="mt-1 text-sm text-slate-500">Uploaded from auth provider</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Name</p>
                  <p className="mt-2 text-lg font-semibold text-white">{user?.displayName || user?.fullName || 'No name provided'}</p>
                </div>
                <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Email</p>
                  <p className="mt-2 text-lg font-semibold text-white">{user?.email || 'Not available'}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-4xl border border-slate-800/70 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30">
            <h2 className="text-lg font-semibold text-white">Account Settings</h2>
            <div className="mt-6 space-y-6">
              <form className="space-y-6" onSubmit={handlePasswordSubmit}>
                <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Change password</p>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">Secure</span>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label className="text-sm font-medium text-slate-300">Current password</label>
                      <input
                        name="currentPassword"
                        type="password"
                        value={passwordForm.currentPassword}
                        onChange={handlePasswordChange}
                        className="mt-2 w-full rounded-3xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                      />
                      {errors.currentPassword && <p className="mt-2 text-sm text-rose-300">{errors.currentPassword}</p>}
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-300">New password</label>
                      <input
                        name="newPassword"
                        type="password"
                        value={passwordForm.newPassword}
                        onChange={handlePasswordChange}
                        className="mt-2 w-full rounded-3xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                      />
                      {errors.newPassword && <p className="mt-2 text-sm text-rose-300">{errors.newPassword}</p>}
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-300">Confirm new password</label>
                      <input
                        name="confirmPassword"
                        type="password"
                        value={passwordForm.confirmPassword}
                        onChange={handlePasswordChange}
                        className="mt-2 w-full rounded-3xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                      />
                      {errors.confirmPassword && <p className="mt-2 text-sm text-rose-300">{errors.confirmPassword}</p>}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {loading ? 'Updating…' : 'Update password'}
                    </button>
                    {statusMessage && <p className="text-sm text-slate-300">{statusMessage}</p>}
                  </div>
                </div>
              </form>

              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5">
                <label className="text-sm uppercase tracking-[0.24em] text-slate-400">Currency</label>
                <select
                  value={currency}
                  onChange={handleCurrencyChange}
                  className="mt-3 w-full rounded-3xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                >
                  {currencyOptions.map((option) => (
                    <option key={option} value={option} className="bg-slate-950 text-slate-100">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5">
                <label className="text-sm uppercase tracking-[0.24em] text-slate-400">Theme</label>
                <select
                  value={theme}
                  onChange={handleThemeChange}
                  className="mt-3 w-full rounded-3xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                >
                  {themeOptions.map((option) => (
                    <option key={option} value={option} className="bg-slate-950 text-slate-100">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-8 rounded-4xl border border-slate-800/70 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30">
          <h2 className="text-lg font-semibold text-white">Data</h2>
          <p className="mt-2 text-sm text-slate-400">Download your recent export from the profile panel.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={downloadCSV}
              className="inline-flex items-center justify-center rounded-3xl bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
            >
              Export CSV
            </button>
            <button
              type="button"
              onClick={downloadPDF}
              className="inline-flex items-center justify-center rounded-3xl bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
            >
              Export PDF
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Profile
