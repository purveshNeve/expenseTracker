import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/UseAuth'

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-800/80 bg-slate-950/95 p-10 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Dashboard</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Welcome, {user?.displayName || user?.email}</h1>
              <p className="mt-2 max-w-2xl text-slate-400">
                You are signed in and ready to track expenses, budgets, and savings from a modern secure account.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/profile"
                className="inline-flex items-center justify-center rounded-3xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
              >
                Profile
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center justify-center rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
              >
                Log out
              </button>
            </div>
          </div>
          <div className="mt-10 rounded-[1.75rem] border border-slate-800/70 bg-slate-900/90 p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl bg-slate-800">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'User avatar'} className="h-full w-full object-cover" />
                ):(
                  <span className="text-3xl text-slate-400">{user?.displayName?.[0] || user?.email?.[0] || 'U'}</span>
                )}
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Signed in as</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{user?.displayName || 'Expense Tracker User'}</h2>
                <p className="text-sm text-slate-500">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
