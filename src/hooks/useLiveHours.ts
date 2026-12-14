import { useEffect, useState } from 'react';
import { getLiveBusinessStatus, type LiveBusinessStatus } from '../utils/businessHours';

export function useLiveHours(): LiveBusinessStatus {
  const [status, setStatus] = useState<LiveBusinessStatus>(() => getLiveBusinessStatus());

  useEffect(() => {
    const update = () => setStatus(getLiveBusinessStatus());
    const intervalId = window.setInterval(update, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return status;
}
