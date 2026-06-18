import { useState } from 'react'

function PasswordInput({ label, name, value, onChange, placeholder, error, autoComplete }) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={name} className="block text-sm font-semibold text-slate-300">
          {label}
        </label>
        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          className="text-sm font-medium text-slate-400 transition hover:text-slate-200"
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>
      <input
        id={name}
        name={name}
        type={showPassword ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-2 w-full rounded-3xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
      />
      {error && <p className="mt-2 text-sm text-rose-300">{error}</p>}
    </div>
  )
}

export default PasswordInput
