import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import { getKhoanThuById, useChiTietThu, danhDauDaDong, danhDauChuaDong } from '../../hooks/useKhoanThu';
import type { KhoanThu } from '../../types';
import { formatCurrency, formatDate } from '../../utils/format';
import { exportToExcel } from '../../utils/exportExcel';

export default function KhoanThuDetail() {
  const { id } = useParams();
  const [khoanThu, setKhoanThu] = useState<KhoanThu | null>(null);
  const { data: chiTiet, loading, refetch } = useChiTietThu(id);

  useEffect(() => {
    if (id) getKhoanThuById(id).then(setKhoanThu);
  }, [id]);

  const daDong = chiTiet.filter((c) => c.trang_thai === 'da_dong');
  const chuaDong = chiTiet.filter((c) => c.trang_thai === 'chua_dong');
  const tongThu = daDong.reduce((sum, c) => sum + Number(c.so_tien_da_dong), 0);

  const handleToggle = async (chiTietId: string, trangThai: string, soTienMacDinh: number) => {
    if (trangThai === 'da_dong') {
      await danhDauChuaDong(chiTietId);
    } else {
      await danhDauDaDong(chiTietId, soTienMacDinh);
    }
    refetch();
  };

  const handleExport = () => {
    exportToExcel(
      `danh-sach-thu-${khoanThu?.ten_quy ?? ''}`,
      'Danh sach thu',
      chiTiet.map((c) => ({
        'Chu ho': c.ho_dan?.ten_chu_ho ?? '',
        'Dia chi': c.ho_dan?.dia_chi ?? '',
        'Trang thai': c.trang_thai === 'da_dong' ? 'Da dong' : 'Chua dong',
        'So tien da dong': c.so_tien_da_dong,
        'Ngay dong': c.ngay_dong ? formatDate(c.ngay_dong) : '',
      })),
    );
  };

  if (!khoanThu) {
    return (
      <Layout title="Chi tiet dot thu" showBack>
        <Spinner />
      </Layout>
    );
  }

  return (
    <Layout title={khoanThu.ten_quy} showBack>
      <Card className="mb-4">
        <p className="text-sm text-gray-500">
          So tien moi ho: <span className="font-semibold text-gray-800">{formatCurrency(khoanThu.so_tien_moi_ho)}</span>
        </p>
        <p className="text-sm text-gray-500">Han thu: {formatDate(khoanThu.han_thu)}</p>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="bg-green-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-green-700">{daDong.length}</p>
            <p className="text-xs text-green-700">Da dong</p>
          </div>
          <div className="bg-red-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-red-700">{chuaDong.length}</p>
            <p className="text-xs text-red-700">Chua dong</p>
          </div>
        </div>
        <p className="text-center mt-3 font-semibold text-gray-800">Tong da thu: {formatCurrency(tongThu)}</p>
        <Button variant="secondary" fullWidth className="mt-3" onClick={handleExport}>
          Xuat Excel danh sach
        </Button>
      </Card>

      {loading ? (
        <Spinner />
      ) : (
        <div className="space-y-2">
          {chiTiet.map((c) => (
            <Card key={c.id} className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-900">{c.ho_dan?.ten_chu_ho}</p>
                <p className="text-xs text-gray-400">{c.ho_dan?.dia_chi}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge color={c.trang_thai === 'da_dong' ? 'green' : 'red'}>
                  {c.trang_thai === 'da_dong' ? 'Da dong' : 'Chua dong'}
                </Badge>
                <button onClick={() => handleToggle(c.id, c.trang_thai, khoanThu.so_tien_moi_ho)} className="text-sm font-semibold text-green-600">
                  {c.trang_thai === 'da_dong' ? 'Huy' : 'Danh dau'}
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </Layout>
  );
}
