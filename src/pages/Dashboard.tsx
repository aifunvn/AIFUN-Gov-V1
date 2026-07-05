import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Stats {
  tongHo: number;
  tongNhanKhau: number;
  phanAnhChuaXuLy: number;
  khoanThuDangMo: number;
}

export default function Dashboard() {
  const { profile } = useAuth();
  const [stats, setStats] = useState<Stats>({ tongHo: 0, tongNhanKhau: 0, phanAnhChuaXuLy: 0, khoanThuDangMo: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [hoDan, nhanKhau, phanAnh, khoanThu] = await Promise.all([
        supabase.from('ho_dan').select('id', { count: 'exact', head: true }),
        supabase.from('nhan_khau').select('id', { count: 'exact', head: true }),
        supabase.from('phan_anh').select('id', { count: 'exact', head: true }).neq('trang_thai', 'da_xu_ly'),
        supabase.from('khoan_thu').select('id', { count: 'exact', head: true }),
      ]);
      setStats({
        tongHo: hoDan.count ?? 0,
        tongNhanKhau: nhanKhau.count ?? 0,
        phanAnhChuaXuLy: phanAnh.count ?? 0,
        khoanThuDangMo: khoanThu.count ?? 0,
      });
      setLoading(false);
    };
    load();
  }, []);

  const cards = [
    { label: 'Tong so ho dan', value: stats.tongHo, to: '/ho-dan', color: 'bg-green-50 text-green-700' },
    { label: 'Tong nhan khau', value: stats.tongNhanKhau, to: '/ho-dan', color: 'bg-blue-50 text-blue-700' },
    { label: 'Phan anh chua xu ly', value: stats.phanAnhChuaXuLy, to: '/phan-anh', color: 'bg-red-50 text-red-700' },
    { label: 'Dot thu quy', value: stats.khoanThuDangMo, to: '/khoan-thu', color: 'bg-yellow-50 text-yellow-700' },
  ];

  return (
    <Layout title={`Xin chao, ${profile?.ho_ten ?? ''}`}>
      <div className="grid grid-cols-2 gap-3">
        {cards.map((c) => (
          <Link key={c.label} to={c.to}>
            <Card className={c.color}>
              <p className="text-3xl font-bold">{loading ? '...' : c.value}</p>
              <p className="text-sm mt-1">{c.label}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <Link to="/ho-dan/moi">
          <Card className="flex items-center gap-3">
            <span className="text-2xl">➕</span>
            <span className="font-semibold">Them ho dan moi</span>
          </Card>
        </Link>
        <Link to="/khoan-thu/moi">
          <Card className="flex items-center gap-3">
            <span className="text-2xl">💰</span>
            <span className="font-semibold">Tao dot thu quy</span>
          </Card>
        </Link>
        <Link to="/thong-bao/moi">
          <Card className="flex items-center gap-3">
            <span className="text-2xl">📢</span>
            <span className="font-semibold">Gui thong bao</span>
          </Card>
        </Link>
        <Link to="/bao-cao">
          <Card className="flex items-center gap-3">
            <span className="text-2xl">📊</span>
            <span className="font-semibold">Xuat bao cao gui xa</span>
          </Card>
        </Link>
      </div>
    </Layout>
  );
}
