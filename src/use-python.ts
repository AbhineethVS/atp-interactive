import { useCallback, useEffect, useRef, useState } from 'react';
import type { PythonJob, PythonReply, PythonRequest } from './python-protocol';

type Status = 'loading' | 'ready' | 'running' | 'unavailable';
const runtimeURL = () => new URL(`${import.meta.env.BASE_URL}runtime/`, window.location.href).href;

export function usePython(onResult: (result: Extract<PythonReply, { kind: 'result' }>) => void, packages: string[] = []) {
  const [status, setStatus] = useState<Status>('loading');
  const [notice, setNotice] = useState('');
  const active = useRef<Worker | null>(null);
  const ready = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const needed = useRef(packages);
  const onResultRef = useRef(onResult);
  useEffect(() => { onResultRef.current = onResult; }, [onResult]);

  const disconnect = useCallback(() => {
    window.clearTimeout(timer.current);
    ready.current = false;
    active.current?.terminate();
    active.current = null;
  }, []);

  const start = useCallback((message = '') => {
    disconnect();
    setNotice(message);
    setStatus('loading');

    function unavailable() {
      disconnect();
      setNotice('Python couldn’t start. Your code is still here. Try loading Python again.');
      setStatus('unavailable');
    }

    try {
      const worker = new Worker(new URL('./python.worker.ts', import.meta.url), { type: 'module' });
      active.current = worker;
      worker.onmessage = ({ data }: MessageEvent<PythonReply>) => {
        if (worker !== active.current) return;
        window.clearTimeout(timer.current);
        if (data.kind === 'unavailable') return unavailable();
        ready.current = true;
        setStatus('ready');
        if (data.kind === 'result') onResultRef.current(data);
      };
      worker.onerror = () => { if (worker === active.current) unavailable(); };
      timer.current = window.setTimeout(unavailable, 30_000);
      worker.postMessage({ kind: 'load', indexURL: runtimeURL(), packages: needed.current } satisfies PythonRequest);
    } catch {
      unavailable();
    }
  }, [disconnect]);

  useEffect(() => {
    start();
    return disconnect;
  }, [start, disconnect]);

  const run = (job: PythonJob) => {
    if (!active.current || !ready.current) return;
    ready.current = false;
    setStatus('running');
    setNotice('');
    timer.current = window.setTimeout(() => {
      start('Run stopped after 4 seconds. Check whether a loop has a way to finish, then try again.');
    }, 4_000);
    active.current.postMessage({ kind: 'execute', job } satisfies PythonRequest);
  };

  return {
    run, status, notice,
    retry: () => start(),
    stop: () => start('Run stopped. Your code is unchanged.'),
  };
}
