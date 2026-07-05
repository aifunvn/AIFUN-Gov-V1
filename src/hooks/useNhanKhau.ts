import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { NhanKhau } from '../types';

export function useNhanKhau(hoDanId: string | undefined) {
  const [data, setData] = useState<NhanKhau[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    if (!hoDanId) {
      setData([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('nhan_khau')
      .select('*')
      .eq('ho_dan_id', hoDanId)
      .order('ngay_sinh');
    if (!error) setData((data as NhanKhau[]) ?? []);
    setLoading(false);
  }, [hoDanId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
}

export async function createNhanKhau(payload: Partial<NhanKhau>) {
  const { data, error } = await supabase.from('nhan_khau').insert(payload).select().single();
  if (error) throw error;
  return data as NhanKhau;
}

export async function updateNhanKhau(id: string, payload: Partial<NhanKhau>) {
  const { data, error } = await supabase.from('nhan_khau').update(payload).eq('id', id).select().single();
  if (error) throw error;
  return data as NhanKhau;
}

export async function deleteNhanKhau(id: string) {
  const { error } = await supabase.from('nhan_khau').delete().eq('id', id);
  if (error) throw error;
}
