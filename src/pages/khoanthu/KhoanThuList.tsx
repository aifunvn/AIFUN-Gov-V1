import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import Spinner from '../../components/ui/Spinner';
import { useKhoanThu } from '../../hooks/useKhoanThu';
import { formatCurrency, formatDate } from '../../utils/format';

export default function KhoanThuList() {
  const { data, loading } = useKhoanThu();
  return (
    <Layout title="Khoan thu - Quy">
      <Link to="/khoan-thu/moi" className="block mb-4">
        <div className="bg-green-600 text-white text-center rounded-xl py-3 font-semibold">+ Tao dot thu moi</div>
      </Link>
      {loading ? (
        <Spinner />
      ) : data.length === 0 ? (
        <EmptyState message="Chua co dot thu nao." />
      ) : (
        <div className="space-y-3">
          {data.map((k) => (
            <Link key={k.id} to={`/khoan-thu/${k.id}`}>
              <Card>
                <p className="font-bold text-gray-900">{k.ten_quy}</p>
                <p className="text-sm text-gray-600">{formatCurrency(k.so_tien_moi_ho)} / ho</p>
                <p className="text-xs text-gray-400 mt-1">Han thu: {formatDate(k.han_thu)}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}
