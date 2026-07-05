import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { createKhoanThu } from '../../hooks/useKhoanThu';

export default function KhoanThuForm() {
  const navigate = useNavigate();
  const [tenQuy, setTenQuy] = useState('');
  const [soTien, setSoTien] = useState('');
  const [hanThu, setHanThu] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const created = await createKhoanThu({
        ten_quy: tenQuy,
        so_tien_moi_ho: Number(soTien) || 0,
        han_thu: hanThu || null,
      });
      navigate(`/khoan-thu/${created.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout title="Tao dot thu quy" showBack>
      <form onSubmit={handleSubmit}>
        <Input label="Ten quy" value={tenQuy} onChange={(e) => setTenQuy(e.target.value)} required placeholder="vd: Quy khuyen hoc 2026" />
        <Input label="So tien moi ho (VND)" type="number" value={soTien} onChange={(e) => setSoTien(e.target.value)} required />
        <Input label="Han thu" type="date" value={hanThu} onChange={(e) => setHanThu(e.target.value)} />
        <Button type="submit" fullWidth disabled={submitting}>
          {submitting ? 'Dang tao...' : 'Tao dot thu'}
        </Button>
      </form>
    </Layout>
  );
}
