import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { HoDan } from '../types';

export function useHoDan(search = '') {
  const [data, setData] = useState<HoDan[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    let query = supabase.from('ho_dan').select('*, to_dan_pho(*)').order('ten_chu_ho');
    if (search.trim()) {
      query = query.ilike('ten_chu_ho', `%${search.trim()}%`);
    }
    const { data, error } = await query;
    if (!error) setData((data as unknown as HoDan[]) ?? []);
    setLoading(false);
  }, [search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
}

export async function getHoDanById(id: string): Promise<HoDan> {
  const { data, error } = await supabase.from('ho_dan').select('*, to_dan_pho(*)').eq('id', id).single();
  if (error) throw error;
  return data as unknown as HoDan;
}

export async function createHoDan(payload: Partial<HoDan>) {
  const { data, error } = await supabase.from('ho_dan').insert(payload).select().single();
  if (error) throw error;
  return data as HoDan;
}

export async function updateHoDan(id: string, payload: Partial<HoDan>) {
  const { data, error } = await supabase.from('ho_dan').update(payload).eq('id', id).select().single();
  if (error) throw error;
  return data as HoDan;
}

export async function deleteHoDan(id: string) {
  const { error } = await supabase.from('ho_dan').delete().eq('id', id);
  if (error) throw error;
}
