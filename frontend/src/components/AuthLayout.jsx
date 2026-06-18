import { Link } from 'react-router-dom'

function AuthLayout({ title, subtitle, ctaText, ctaLink, ctaAction, children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_40%)] opacity-80" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80 bg-[radial-gradient(circle_at_bottom,_rgba(168,85,247,0.16),_transparent_35%)] opacity-70" />
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl space-y-6 lg:pr-10">
            <p className="inline-flex rounded-full bg-sky-500/10 px-4 py-1 text-sm font-semibold text-sky-300 ring-1 ring-sky-300/20">
              Premium finance workspace
            </p>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
              <p className="text-slate-300">{subtitle}</p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-10">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">Secure access</h2>
                <p className="mt-1 text-sm text-slate-500">Fast login, safe account handling, and polished auth flows.</p>
                <p className="mt-1 text-sm text-slate-500">{ctaText}</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300 ring-1 ring-slate-700/80">
                <Link to={ctaLink} className="font-medium text-sky-300 transition hover:text-sky-100">
                  {ctaAction}
                </Link>
              </div>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
