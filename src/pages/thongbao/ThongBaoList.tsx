import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import Spinner from '../../components/ui/Spinner';
import { useThongBao } from '../../hooks/useThongBao';
import { formatDate } from '../../utils/format';

export default function ThongBaoList() {
  const { data, loading } = useThongBao();
  return (
    <Layout title="Thong bao thon" showBack>
      <Link to="/thong-bao/moi" className="block mb-4">
        <div className="bg-green-600 text-white text-center rounded-xl py-3 font-semibold">+ Tao thong bao</div>
      </Link>
      {loading ? (
        <Spinner />
      ) : data.length === 0 ? (
        <EmptyState message="Chua co thong bao nao." />
      ) : (
        <div className="space-y-3">
          {data.map((t) => (
            <Card key={t.id}>
              <p className="font-bold text-gray-900">{t.tieu_de}</p>
              <p className="text-sm text-gray-600 mt-1">{t.noi_dung}</p>
              <p className="text-xs text-gray-400 mt-2">
                {t.doi_tuong_nhan === 'toan_thon' ? 'Gui toan thon' : 'Gui theo to'} · {formatDate(t.ngay_gui)}
              </p>
            </Card>
          ))}
        </div>
      )}
    </Layout>
  );
}
