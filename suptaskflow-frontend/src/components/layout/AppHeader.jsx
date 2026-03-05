import ThemeToggle from './ThemeToggle';

/**
 * Generic top header bar.
 * `left`  – slot for logo / back button
 * `right` – slot for extra actions (logout, user info…)
 */
export default function AppHeader({ isDark, onToggleTheme, left, right }) {
  return (
    <header className={isDark ? 'bg-slate-800 shadow-sm' : 'bg-white shadow-sm'}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">{left}</div>
        <div className="flex items-center gap-4">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          {right}
        </div>
      </div>
    </header>
  );
}