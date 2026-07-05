import { useState } from 'react';
import type { FormEvent } from 'react';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { createNhanKhau, updateNhanKhau } from '../../hooks/useNhanKhau';
import type { NhanKhau } from '../../types';

interface Props {
  hoDanId: string;
  nhanKhau: NhanKhau | null;
  onDone: () => void;
}

export default function NhanKhauForm({ hoDanId, nhanKhau, onDone }: Props) {
  const [hoTen, setHoTen] = useState(nhanKhau?.ho_ten ?? '');
  const [ngaySinh, setNgaySinh] = useState(nhanKhau?.ngay_sinh ?? '');
  const [gioiTinh, setGioiTinh] = useState(nhanKhau?.gioi_tinh ?? 'nam');
  const [quanHe, setQuanHe] = useState(nhanKhau?.quan_he_voi_chu_ho ?? '');
  const [tinhTrang, setTinhTrang] = useState(nhanKhau?.tinh_trang_cu_tru ?? 'thuong_tru');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      ho_dan_id: hoDanId,
      ho_ten: hoTen,
      ngay_sinh: ngaySinh || null,
      gioi_tinh: gioiTinh,
      quan_he_voi_chu_ho: quanHe || null,
      tinh_trang_cu_tru: tinhTrang,
      ngay_cap_nhat: new Date().toISOString(),
    } as Partial<NhanKhau>;
    try {
      if (nhanKhau) {
        await updateNhanKhau(nhanKhau.id, payload);
      } else {
        await createNhanKhau(payload);
      }
      onDone();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Ho ten" value={hoTen} onChange={(e) => setHoTen(e.target.value)} required />
      <Input label="Ngay sinh" type="date" value={ngaySinh ?? ''} onChange={(e) => setNgaySinh(e.target.value)} />
      <Select label="Gioi tinh" value={gioiTinh ?? 'nam'} onChange={(e) => setGioiTinh(e.target.value as 'nam' | 'nu' | 'khac')}>
        <option value="nam">Nam</option>
        <option value="nu">Nu</option>
        <option value="khac">Khac</option>
      </Select>
      <Input
        label="Quan he voi chu ho"
        value={quanHe ?? ''}
        onChange={(e) => setQuanHe(e.target.value)}
        placeholder="vd: Con, Vo, Chu ho..."
      />
      <Select
        label="Tinh trang cu tru"
        value={tinhTrang}
        onChange={(e) => setTinhTrang(e.target.value as 'thuong_tru' | 'tam_tru' | 'tam_vang')}
      >
        <option value="thuong_tru">Thuong tru</option>
        <option value="tam_tru">Tam tru</option>
        <option value="tam_vang">Tam vang</option>
      </Select>
      <Button type="submit" fullWidth disabled={submitting}>
        {submitting ? 'Dang luu...' : 'Luu'}
      </Button>
    </form>
  );
}
