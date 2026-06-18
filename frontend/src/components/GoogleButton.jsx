function GoogleButton({ children, onClick, loading }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex w-full items-center justify-center gap-3 rounded-3xl border border-slate-700/90 bg-slate-900/95 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-80"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M21.35 11.1H12.18v2.86h5.76c-.24 1.36-1.06 2.52-2.24 3.3v2.74h3.62c2.12-1.96 3.34-4.84 3.34-8.5 0-.6-.06-1.18-.16-1.74z" fill="#4285F4" />
        <path d="M12.18 22c2.97 0 5.46-.98 7.28-2.64l-3.62-2.74c-1 .68-2.28 1.08-3.66 1.08-2.82 0-5.22-1.9-6.08-4.46H2.38v2.8C4.19 19.98 7.85 22 12.18 22z" fill="#34A853" />
        <path d="M6.1 13.24a7.42 7.42 0 010-4.48V5.96H2.38a11.98 11.98 0 000 12.08l3.72-2.8z" fill="#FBBC05" />
        <path d="M12.18 4.52c1.6 0 3.04.55 4.18 1.63l3.12-3.12C17.62 1.28 15.14 0 12.18 0 7.85 0 4.2 2.02 2.38 5.96l3.72 2.8c.86-2.56 3.26-4.46 6.08-4.46z" fill="#EA4335" />
      </svg>
      <span>{loading ? 'Processing...' : children}</span>
    </button>
  )
}

export default GoogleButton
