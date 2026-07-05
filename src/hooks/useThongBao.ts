import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { ThongBao } from '../types';

export function useThongBao() {
  const [data, setData] = useState<ThongBao[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from('thong_bao').select('*').order('ngay_gui', { ascending: false });
    if (!error) setData((data as ThongBao[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
}

export async function createThongBao(payload: Partial<ThongBao>) {
  const { data, error } = await supabase.from('thong_bao').insert(payload).select().single();
  if (error) throw error;
  return data as ThongBao;
}
