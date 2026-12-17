import { useState, useEffect, useRef } from 'react';
import { request } from '../services/api';
export function useShop() {
  const [data, setData] = useState(null),
    [busy, setBusy] = useState(true),
    [message, tell] = useState('');
  const lock = useRef(false);
  async function run(job) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    tell('');
    try {
      await job();
    } catch (error) {
      tell(error.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  async function load() {
    setData(await fetchShop());
  }
  function refresh() {
    return run(load);
  }
  useEffect(() => {
    let active = true;
    fetchShop()
      .then(result => {
        if (active) setData(result);
      })
      .catch(error => {
        if (active) tell(error.message);
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, []);
  function save(path, method, body, done) {
    return run(async () => {
      await request(path, method, body);
      done?.();
      try {
        await load();
        tell(method === 'DELETE' ? 'Deleted' : 'Saved successfully');
      } catch {
        setData(null);
        tell('Saved. Refresh to reload.');
      }
    });
  }
  return { ...data, ready: !!data, busy, message, tell, refresh, save };
}
async function fetchShop() {
  const [categories, products, { history }] = await Promise.all(
    ['categories', 'products', 'inventory'].map(path => request(path)),
  );
  return { categories, products, history };
}
