import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Textarea from '../../components/ui/Textarea';
import Spinner from '../../components/ui/Spinner';
import { getPhanAnhById, updatePhanAnh } from '../../hooks/usePhanAnh';
import type { PhanAnh, TrangThaiPhanAnh } from '../../types';
import { formatDate } from '../../utils/format';

const trangThaiLabel: Record<string, string> = { moi: 'Moi', dang_xu_ly: 'Dang xu ly', da_xu_ly: 'Da xu ly' };
const badgeColor: Record<string, 'green' | 'yellow' | 'red'> = { moi: 'red', dang_xu_ly: 'yellow', da_xu_ly: 'green' };

export default function PhanAnhDetail() {
  const { id } = useParams();
  const [phanAnh, setPhanAnh] = useState<PhanAnh | null>(null);
  const [ghiChu, setGhiChu] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    if (!id) return;
    setLoading(true);
    const data = await getPhanAnhById(id);
    setPhanAnh(data);
    setGhiChu(data.ghi_chu_xu_ly ?? '');
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const changeStatus = async (trangThai: TrangThaiPhanAnh) => {
    if (!id) return;
    setSubmitting(true);
    try {
      await updatePhanAnh(id, {
        trang_thai: trangThai,
        ghi_chu_xu_ly: ghiChu || null,
        ngay_xu_ly: trangThai === 'da_xu_ly' ? new Date().toISOString() : null,
      });
      await load();
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !phanAnh) {
    return (
      <Layout title="Chi tiet phan anh" showBack>
        <Spinner />
      </Layout>
    );
  }

  return (
    <Layout title="Chi tiet phan anh" showBack>
      <Card className="mb-4">
        <div className="flex justify-between items-start mb-2">
          <p className="font-bold text-gray-900">{phanAnh.loai_phan_anh}</p>
          <Badge color={badgeColor[phanAnh.trang_thai]}>{trangThaiLabel[phanAnh.trang_thai]}</Badge>
        </div>
        <p className="text-gray-700 mb-2">{phanAnh.noi_dung}</p>
        <p className="text-sm text-gray-400">Nguoi gui: {phanAnh.ho_dan?.ten_chu_ho ?? phanAnh.nguoi_gui ?? 'An danh'}</p>
        <p className="text-sm text-gray-400">Ngay tao: {formatDate(phanAnh.ngay_tao)}</p>
        {phanAnh.ngay_xu_ly && <p className="text-sm text-gray-400">Ngay xu ly: {formatDate(phanAnh.ngay_xu_ly)}</p>}
      </Card>

      <Textarea label="Ghi chu xu ly" rows={3} value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} />

      <div className="flex flex-col gap-2">
        <Button disabled={submitting || phanAnh.trang_thai === 'dang_xu_ly'} onClick={() => changeStatus('dang_xu_ly')} variant="secondary">
          Chuyen "Dang xu ly"
        </Button>
        <Button disabled={submitting || phanAnh.trang_thai === 'da_xu_ly'} onClick={() => changeStatus('da_xu_ly')}>
          Danh dau "Da xu ly"
        </Button>
      </div>
    </Layout>
  );
}
