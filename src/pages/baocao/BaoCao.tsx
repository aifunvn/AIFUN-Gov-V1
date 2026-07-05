import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { supabase } from '../../lib/supabase';
import { exportToExcel } from '../../utils/exportExcel';
import { exportToPdf } from '../../utils/exportPdf';
import { formatCurrency } from '../../utils/format';

interface ReportData {
  tongHo: number;
  tongNhanKhau: number;
  tongPhanAnhXuLy: number;
  tongThuQuy: number;
}

export default function BaoCao() {
  const [ky, setKy] = useState('');
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const [hoDan, nhanKhau, phanAnh, chiTietThu] = await Promise.all([
      supabase.from('ho_dan').select('id', { count: 'exact', head: true }),
      supabase.from('nhan_khau').select('id', { count: 'exact', head: true }),
      supabase.from('phan_anh').select('id', { count: 'exact', head: true }).eq('trang_thai', 'da_xu_ly'),
      supabase.from('chi_tiet_thu').select('so_tien_da_dong').eq('trang_thai', 'da_dong'),
    ]);
    const tongThuQuy = ((chiTietThu.data as { so_tien_da_dong: number }[]) ?? []).reduce(
      (sum, r) => sum + Number(r.so_tien_da_dong),
      0,
    );
    const report: ReportData = {
      tongHo: hoDan.count ?? 0,
      tongNhanKhau: nhanKhau.count ?? 0,
      tongPhanAnhXuLy: phanAnh.count ?? 0,
      tongThuQuy,
    };
    setData(report);

    await supabase.from('bao_cao').insert({
      ky_bao_cao: ky || 'Chua dat ten',
      tong_ho: report.tongHo,
      tong_nhan_khau: report.tongNhanKhau,
      tong_phan_anh_xu_ly: report.tongPhanAnhXuLy,
      tong_thu_quy: report.tongThuQuy,
      ngay_xuat: new Date().toISOString(),
    });
    setLoading(false);
  };

  const rows: [string, string][] = data
    ? [
        ['Tong so ho dan', String(data.tongHo)],
        ['Tong nhan khau', String(data.tongNhanKhau)],
        ['Phan anh da xu ly', String(data.tongPhanAnhXuLy)],
        ['Tong thu quy', formatCurrency(data.tongThuQuy)],
      ]
    : [];

  return (
    <Layout title="Bao cao gui xa" showBack>
      <Input label="Ky bao cao" value={ky} onChange={(e) => setKy(e.target.value)} placeholder="vd: Thang 7/2026" />
      <Button fullWidth onClick={handleGenerate} disabled={loading}>
        {loading ? 'Dang tong hop...' : 'Tong hop so lieu'}
      </Button>

      {data && (
        <Card className="mt-4">
          <h3 className="font-bold text-gray-900 mb-2">Ket qua ky: {ky || 'Chua dat ten'}</h3>
          <div className="space-y-1 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between border-b border-gray-100 py-1">
                <span className="text-gray-500">{label}</span>
                <span className="font-semibold text-gray-800">{value}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() =>
                exportToExcel(
                  `bao-cao-${ky || 'thon'}`,
                  'Bao cao',
                  rows.map(([label, value]) => ({ 'Chi tieu': label, 'Gia tri': value })),
                )
              }
            >
              Xuat Excel
            </Button>
            <Button
              className="flex-1"
              onClick={() => exportToPdf(`Bao cao thon - Ky ${ky || ''}`, ['Chi tieu', 'Gia tri'], rows, `bao-cao-${ky || 'thon'}`)}
            >
              Xuat PDF
            </Button>
          </div>
        </Card>
      )}
    </Layout>
  );
}
