import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={isDark
        ? 'flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700 text-slate-100 hover:bg-slate-600'
        : 'flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200'}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      <span className="text-sm">{isDark ? 'Mode clair' : 'Mode sombre'}</span>
    </button>
  );
}