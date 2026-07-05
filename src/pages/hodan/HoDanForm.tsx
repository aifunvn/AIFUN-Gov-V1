import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { useToDanPho } from '../../hooks/useToDanPho';
import { createHoDan, updateHoDan, getHoDanById } from '../../hooks/useHoDan';

export default function HoDanForm() {
  const { id } = useParams();
  const isEdit = Boolean(id) && id !== 'moi';
  const navigate = useNavigate();
  const { data: toList } = useToDanPho();

  const [tenChuHo, setTenChuHo] = useState('');
  const [diaChi, setDiaChi] = useState('');
  const [soNha, setSoNha] = useState('');
  const [toId, setToId] = useState('');
  const [soDienThoai, setSoDienThoai] = useState('');
  const [ghiChu, setGhiChu] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      getHoDanById(id).then((h) => {
        setTenChuHo(h.ten_chu_ho);
        setDiaChi(h.dia_chi);
        setSoNha(h.so_nha ?? '');
        setToId(h.to_id ?? '');
        setSoDienThoai(h.so_dien_thoai ?? '');
        setGhiChu(h.ghi_chu ?? '');
      });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      ten_chu_ho: tenChuHo,
      dia_chi: diaChi,
      so_nha: soNha || null,
      to_id: toId || null,
      so_dien_thoai: soDienThoai || null,
      ghi_chu: ghiChu || null,
    };
    try {
      if (isEdit && id) {
        await updateHoDan(id, payload);
        navigate(`/ho-dan/${id}`);
      } else {
        const created = await createHoDan(payload);
        navigate(`/ho-dan/${created.id}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout title={isEdit ? 'Sua ho dan' : 'Them ho dan'} showBack>
      <form onSubmit={handleSubmit}>
        <Input label="Ten chu ho" value={tenChuHo} onChange={(e) => setTenChuHo(e.target.value)} required />
        <Input label="Dia chi" value={diaChi} onChange={(e) => setDiaChi(e.target.value)} required />
        <Input label="So nha" value={soNha} onChange={(e) => setSoNha(e.target.value)} />
        <Select label="To / xom" value={toId} onChange={(e) => setToId(e.target.value)}>
          <option value="">-- Chon to --</option>
          {toList.map((t) => (
            <option key={t.id} value={t.id}>
              {t.ten_to}
            </option>
          ))}
        </Select>
        <Input label="So dien thoai" value={soDienThoai} onChange={(e) => setSoDienThoai(e.target.value)} />
        <Input label="Ghi chu" value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} />
        <Button type="submit" fullWidth disabled={submitting}>
          {submitting ? 'Dang luu...' : 'Luu'}
        </Button>
      </form>
    </Layout>
  );
}
