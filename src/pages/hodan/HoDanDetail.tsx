import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Spinner from '../../components/ui/Spinner';
import { getHoDanById, deleteHoDan } from '../../hooks/useHoDan';
import { useNhanKhau, deleteNhanKhau } from '../../hooks/useNhanKhau';
import NhanKhauForm from '../nhankhau/NhanKhauForm';
import type { HoDan, NhanKhau } from '../../types';
import { formatDate } from '../../utils/format';

const cuTruLabel: Record<string, string> = {
  thuong_tru: 'Thuong tru',
  tam_tru: 'Tam tru',
  tam_vang: 'Tam vang',
};

export default function HoDanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hoDan, setHoDan] = useState<HoDan | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNK, setEditingNK] = useState<NhanKhau | null>(null);
  const { data: nhanKhauList, loading: loadingNK, refetch } = useNhanKhau(id);

  const load = async () => {
    if (!id) return;
    setLoading(true);
    const data = await getHoDanById(id);
    setHoDan(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleDelete = async () => {
    if (!id) return;
    if (!confirm('Xoa ho dan nay? Toan bo nhan khau lien quan cung se bi xoa.')) return;
    await deleteHoDan(id);
    navigate('/ho-dan');
  };

  const handleDeleteNK = async (nkId: string) => {
    if (!confirm('Xoa nhan khau nay?')) return;
    await deleteNhanKhau(nkId);
    refetch();
  };

  if (loading || !hoDan) {
    return (
      <Layout title="Chi tiet ho dan" showBack>
        <Spinner />
      </Layout>
    );
  }

  return (
    <Layout title="Chi tiet ho dan" showBack>
      <Card className="mb-4">
        <p className="text-xl font-bold text-gray-900">{hoDan.ten_chu_ho}</p>
        <p className="text-gray-500">
          {hoDan.dia_chi} {hoDan.so_nha ? `- So nha ${hoDan.so_nha}` : ''}
        </p>
        {hoDan.to_dan_pho && <p className="text-gray-500">To: {hoDan.to_dan_pho.ten_to}</p>}
        {hoDan.so_dien_thoai && <p className="text-gray-500">SDT: {hoDan.so_dien_thoai}</p>}
        {hoDan.ghi_chu && <p className="text-gray-400 text-sm mt-1">Ghi chu: {hoDan.ghi_chu}</p>}
        <div className="flex gap-2 mt-3">
          <Link to={`/ho-dan/${id}/sua`} className="flex-1">
            <Button variant="secondary" fullWidth>
              Sua
            </Button>
          </Link>
          <Button variant="danger" onClick={handleDelete} className="flex-1">
            Xoa
          </Button>
        </div>
      </Card>

      <div className="flex items-center justify-between mb-2">
        <h2 className="font-bold text-gray-900">Nhan khau ({nhanKhauList.length})</h2>
        <button
          className="text-green-600 font-semibold text-sm"
          onClick={() => {
            setEditingNK(null);
            setModalOpen(true);
          }}
        >
          + Them
        </button>
      </div>

      {loadingNK ? (
        <Spinner />
      ) : nhanKhauList.length === 0 ? (
        <p className="text-gray-400 text-sm mb-4">Chua co nhan khau nao.</p>
      ) : (
        <div className="space-y-2 mb-4">
          {nhanKhauList.map((nk) => (
            <Card key={nk.id}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-900">{nk.ho_ten}</p>
                  <p className="text-sm text-gray-500">
                    {nk.quan_he_voi_chu_ho ?? '—'} · Sinh {formatDate(nk.ngay_sinh)}
                  </p>
                </div>
                <Badge color={nk.tinh_trang_cu_tru === 'thuong_tru' ? 'green' : nk.tinh_trang_cu_tru === 'tam_tru' ? 'yellow' : 'gray'}>
                  {cuTruLabel[nk.tinh_trang_cu_tru]}
                </Badge>
              </div>
              <div className="flex gap-3 mt-2 text-sm">
                <button
                  className="text-green-600 font-semibold"
                  onClick={() => {
                    setEditingNK(nk);
                    setModalOpen(true);
                  }}
                >
                  Sua
                </button>
                <button className="text-red-600 font-semibold" onClick={() => handleDeleteNK(nk.id)}>
                  Xoa
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingNK ? 'Sua nhan khau' : 'Them nhan khau'}>
        <NhanKhauForm
          hoDanId={id as string}
          nhanKhau={editingNK}
          onDone={() => {
            setModalOpen(false);
            refetch();
          }}
        />
      </Modal>
    </Layout>
  );
}
