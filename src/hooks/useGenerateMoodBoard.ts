import { useState, useCallback } from 'react';
import type { MoodBoardData, Status } from '../types';
import { generateMoodBoard } from '../lib/api';

export function useGenerateMoodBoard() {
  const [status, setStatus] = useState<Status>('idle');
  const [data, setData] = useState<MoodBoardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (concept: string) => {
    setStatus('loading');
    setError(null);
    try {
      const result = await generateMoodBoard(concept);
      setData(result);
      setStatus('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setData(null);
    setError(null);
  }, []);

  return { status, data, error, generate, reset };
}
