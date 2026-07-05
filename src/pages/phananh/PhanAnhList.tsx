import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import Spinner from '../../components/ui/Spinner';
import { usePhanAnh } from '../../hooks/usePhanAnh';
import { formatDate } from '../../utils/format';
import type { TrangThaiPhanAnh } from '../../types';

const tabs: { key: TrangThaiPhanAnh | 'tat_ca'; label: string }[] = [
  { key: 'tat_ca', label: 'Tat ca' },
  { key: 'moi', label: 'Moi' },
  { key: 'dang_xu_ly', label: 'Dang xu ly' },
  { key: 'da_xu_ly', label: 'Da xu ly' },
];

const badgeColor: Record<string, 'green' | 'yellow' | 'red' | 'gray'> = {
  moi: 'red',
  dang_xu_ly: 'yellow',
  da_xu_ly: 'green',
};

const trangThaiLabel: Record<string, string> = {
  moi: 'Moi',
  dang_xu_ly: 'Dang xu ly',
  da_xu_ly: 'Da xu ly',
};

export default function PhanAnhList() {
  const [tab, setTab] = useState<TrangThaiPhanAnh | 'tat_ca'>('tat_ca');
  const { data, loading } = usePhanAnh(tab);

  return (
    <Layout title="Phan anh - Kien nghi">
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${
              tab === t.key ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <Link to="/phan-anh/moi" className="block mb-4">
        <div className="bg-green-600 text-white text-center rounded-xl py-3 font-semibold">+ Ghi nhan phan anh</div>
      </Link>
      {loading ? (
        <Spinner />
      ) : data.length === 0 ? (
        <EmptyState message="Khong co phan anh nao." />
      ) : (
        <div className="space-y-3">
          {data.map((p) => (
            <Link key={p.id} to={`/phan-anh/${p.id}`}>
              <Card>
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-gray-900">{p.loai_phan_anh}</p>
                  <Badge color={badgeColor[p.trang_thai]}>{trangThaiLabel[p.trang_thai]}</Badge>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{p.noi_dung}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {p.ho_dan?.ten_chu_ho ?? p.nguoi_gui ?? 'An danh'} · {formatDate(p.ngay_tao)}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}
