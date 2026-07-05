import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { PhanAnh, TrangThaiPhanAnh } from '../types';

export function usePhanAnh(trangThai?: TrangThaiPhanAnh | 'tat_ca') {
  const [data, setData] = useState<PhanAnh[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    let query = supabase.from('phan_anh').select('*, ho_dan(*)').order('ngay_tao', { ascending: false });
    if (trangThai && trangThai !== 'tat_ca') {
      query = query.eq('trang_thai', trangThai);
    }
    const { data, error } = await query;
    if (!error) setData((data as unknown as PhanAnh[]) ?? []);
    setLoading(false);
  }, [trangThai]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
}

export async function getPhanAnhById(id: string): Promise<PhanAnh> {
  const { data, error } = await supabase.from('phan_anh').select('*, ho_dan(*)').eq('id', id).single();
  if (error) throw error;
  return data as unknown as PhanAnh;
}

export async function createPhanAnh(payload: Partial<PhanAnh>) {
  const { data, error } = await supabase.from('phan_anh').insert(payload).select().single();
  if (error) throw error;
  return data as PhanAnh;
}

export async function updatePhanAnh(id: string, payload: Partial<PhanAnh>) {
  const { data, error } = await supabase.from('phan_anh').update(payload).eq('id', id).select().single();
  if (error) throw error;
  return data as PhanAnh;
}
