import { useNavigate } from 'react-router-dom';

export default function Header({ title, showBack }: { title: string; showBack?: boolean }) {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 bg-green-600 text-white px-4 py-4 flex items-center gap-3 shadow">
      {showBack && (
        <button onClick={() => navigate(-1)} className="text-2xl leading-none" aria-label="Quay lai">
          ←
        </button>
      )}
      <h1 className="text-lg font-bold truncate">{title}</h1>
    </header>
  );
}
