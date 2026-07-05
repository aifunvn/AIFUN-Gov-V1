import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import { createThongBao } from '../../hooks/useThongBao';
import { useToDanPho } from '../../hooks/useToDanPho';
import { useAuth } from '../../contexts/AuthContext';

export default function ThongBaoForm() {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { data: toList } = useToDanPho();
  const [tieuDe, setTieuDe] = useState('');
  const [noiDung, setNoiDung] = useState('');
  const [doiTuong, setDoiTuong] = useState('toan_thon');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createThongBao({
        tieu_de: tieuDe,
        noi_dung: noiDung,
        doi_tuong_nhan: doiTuong,
        nguoi_tao: profile?.id ?? null,
        ngay_gui: new Date().toISOString(),
      });
      navigate('/thong-bao');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout title="Tao thong bao" showBack>
      <form onSubmit={handleSubmit}>
        <Input label="Tieu de" value={tieuDe} onChange={(e) => setTieuDe(e.target.value)} required />
        <Textarea label="Noi dung" rows={5} value={noiDung} onChange={(e) => setNoiDung(e.target.value)} required />
        <Select label="Gui cho" value={doiTuong} onChange={(e) => setDoiTuong(e.target.value)}>
          <option value="toan_thon">Toan thon</option>
          {toList.map((t) => (
            <option key={t.id} value={t.id}>
              {t.ten_to}
            </option>
          ))}
        </Select>
        <Button type="submit" fullWidth disabled={submitting}>
          {submitting ? 'Dang gui...' : 'Gui thong bao'}
        </Button>
      </form>
    </Layout>
  );
}
