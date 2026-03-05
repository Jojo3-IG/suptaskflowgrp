import { Loader as LucideLoader } from 'lucide-react';

export default function Loader({ isDark = false }) {
  return (
    <div className={isDark
      ? 'min-h-screen bg-slate-900 flex items-center justify-center'
      : 'min-h-screen bg-gray-50 flex items-center justify-center'}>
      <LucideLoader
        className={isDark ? 'animate-spin text-slate-100' : 'animate-spin text-blue-600'}
        size={48}
      />
    </div>
  );
}