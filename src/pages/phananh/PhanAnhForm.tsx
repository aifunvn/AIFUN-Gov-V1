import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import { createPhanAnh } from '../../hooks/usePhanAnh';
import { useHoDan } from '../../hooks/useHoDan';

const loaiOptions = ['Duong xa', 'Ve sinh moi truong', 'An ninh trat tu', 'Khac'];

export default function PhanAnhForm() {
  const navigate = useNavigate();
  const { data: hoDanList } = useHoDan();
  const [hoDanId, setHoDanId] = useState('');
  const [nguoiGui, setNguoiGui] = useState('');
  const [loai, setLoai] = useState(loaiOptions[0]);
  const [noiDung, setNoiDung] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createPhanAnh({
        ho_dan_id: hoDanId || null,
        nguoi_gui: nguoiGui || null,
        loai_phan_anh: loai,
        noi_dung: noiDung,
        trang_thai: 'moi',
        ngay_tao: new Date().toISOString(),
      });
      navigate('/phan-anh');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout title="Ghi nhan phan anh" showBack>
      <form onSubmit={handleSubmit}>
        <Select label="Ho dan lien quan (neu co)" value={hoDanId} onChange={(e) => setHoDanId(e.target.value)}>
          <option value="">-- Khong chon --</option>
          {hoDanList.map((h) => (
            <option key={h.id} value={h.id}>
              {h.ten_chu_ho}
            </option>
          ))}
        </Select>
        <Input label="Nguoi gui" value={nguoiGui} onChange={(e) => setNguoiGui(e.target.value)} placeholder="Ten nguoi phan anh" />
        <Select label="Loai phan anh" value={loai} onChange={(e) => setLoai(e.target.value)}>
          {loaiOptions.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </Select>
        <Textarea label="Noi dung" rows={4} value={noiDung} onChange={(e) => setNoiDung(e.target.value)} required />
        <Button type="submit" fullWidth disabled={submitting}>
          {submitting ? 'Dang gui...' : 'Gui phan anh'}
        </Button>
      </form>
    </Layout>
  );
}
