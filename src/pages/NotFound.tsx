import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3">
      <p className="text-xl font-bold">Khong tim thay trang</p>
      <Link to="/" className="text-green-600 font-semibold">
        Ve trang chu
      </Link>
    </div>
  );
}
