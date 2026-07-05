import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { ToDanPho } from '../types';

export function useToDanPho() {
  const [data, setData] = useState<ToDanPho[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from('to_dan_pho').select('*').order('ten_to');
    if (!error) setData((data as ToDanPho[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
}
