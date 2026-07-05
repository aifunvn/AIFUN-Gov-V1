import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { KhoanThu, ChiTietThu } from '../types';

export function useKhoanThu() {
  const [data, setData] = useState<KhoanThu[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from('khoan_thu').select('*').order('ngay_tao', { ascending: false });
    if (!error) setData((data as KhoanThu[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
}

export async function getKhoanThuById(id: string): Promise<KhoanThu> {
  const { data, error } = await supabase.from('khoan_thu').select('*').eq('id', id).single();
  if (error) throw error;
  return data as KhoanThu;
}

export async function createKhoanThu(payload: Partial<KhoanThu>) {
  const { data, error } = await supabase.from('khoan_thu').insert(payload).select().single();
  if (error) throw error;
  const khoanThu = data as KhoanThu;

  const { data: hoDanList } = await supabase.from('ho_dan').select('id');
  if (hoDanList && hoDanList.length > 0) {
    const rows = (hoDanList as { id: string }[]).map((h) => ({
      khoan_thu_id: khoanThu.id,
      ho_dan_id: h.id,
      so_tien_da_dong: 0,
      trang_thai: 'chua_dong',
    }));
    await supabase.from('chi_tiet_thu').insert(rows);
  }

  return khoanThu;
}

export function useChiTietThu(khoanThuId: string | undefined) {
  const [data, setData] = useState<ChiTietThu[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    if (!khoanThuId) {
      setData([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('chi_tiet_thu')
      .select('*, ho_dan(*)')
      .eq('khoan_thu_id', khoanThuId)
      .order('trang_thai');
    if (!error) setData((data as unknown as ChiTietThu[]) ?? []);
    setLoading(false);
  }, [khoanThuId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
}

export async function danhDauDaDong(id: string, soTien: number) {
  const { error } = await supabase
    .from('chi_tiet_thu')
    .update({ so_tien_da_dong: soTien, trang_thai: 'da_dong', ngay_dong: new Date().toISOString() })
    .eq('id', id);
  if (error) throw error;
}

export async function danhDauChuaDong(id: string) {
  const { error } = await supabase
    .from('chi_tiet_thu')
    .update({ so_tien_da_dong: 0, trang_thai: 'chua_dong', ngay_dong: null })
    .eq('id', id);
  if (error) throw error;
}
