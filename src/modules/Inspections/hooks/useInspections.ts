import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import storage from '../../../handler/Storage';
import { STORAGE_KEYS } from '../../../preference/StaticVariables';
import { useAuth } from '../../../services/Context/AuthContext';
import type { Inspection } from '../../../types/Inspection';

const useInspections = () => {
  const { user } = useAuth();
  const userId = user?.id;
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const reload = useCallback(() => {
    if (userId === undefined) {
      setInspections([]);
      setLoaded(true);
      return;
    }
    try {
      const saved = storage.getString(`${STORAGE_KEYS.INSPECTIONS_PREFIX}${userId}`);
      const parsed: unknown = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) {
        throw new Error('Invalid inspections');
      }
      setInspections(parsed.filter((item: Inspection) => item.userId === userId));
      setError(false);
    } catch (readError) {
      console.log('Could not read inspections:', readError);
      setError(true);
    } finally {
      setLoaded(true);
      setRefreshing(false);
    }
  }, [userId]);

  useFocusEffect(useCallback(() => {
    reload();
  }, [reload]));

  const refresh = () => {
    setRefreshing(true);
    reload();
  };

  const saveInspection = (inspection: Inspection) => {
    if (userId === undefined || inspection.userId !== userId) {
      throw new Error('Inspection user does not match');
    }
    const key = `${STORAGE_KEYS.INSPECTIONS_PREFIX}${userId}`;
    const saved = storage.getString(key);
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(parsed)) {
      throw new Error('Invalid inspections');
    }
    const current: Inspection[] = parsed.filter((item: Inspection) => item.userId === userId);
    const index = current.findIndex(item => item.id === inspection.id);
    if (index === -1) {
      current.unshift(inspection);
    } else {
      current[index] = inspection;
    }
    storage.set(key, JSON.stringify(current));
    setInspections(current);
  };

  return { inspections, error, loaded, refreshing, reload, refresh, saveInspection };
};

export default useInspections;
