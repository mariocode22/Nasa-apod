import { useState, useEffect } from 'react';
import { fetchNasaApods } from './callData';
import type { UseNasaApodsReturn } from '../types/types';
import type { Astros } from '../types/types';



export const useNasaApods = (): UseNasaApodsReturn => {
  const [data, setData] = useState<Astros[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const apods = await fetchNasaApods();
      setData(apods);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      console.error('Error al cargar datos de NASA:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const refetch = () => {
    loadData();
  };

  return { data, loading, error, refetch };
};
