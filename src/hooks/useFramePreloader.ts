import { useCallback, useEffect, useRef, useState } from 'react';
import { TOTAL_FRAMES } from '../data/salonData';

const WORKER_COUNT = 10;

function getFrameUrl(index: number): string {
  const num = String(index + 1).padStart(3, '0');
  return `/frames_webp/frame_${num}.webp`;
}

function loadBitmap(url: string): Promise<ImageBitmap> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      createImageBitmap(img)
        .then(resolve)
        .catch((err: unknown) => reject(err));
    };
    img.onerror = () => reject(new Error(`Unable to load studio artwork (${url})`));
    img.src = url;
  });
}

function buildPriorityQueue(totalFrames: number): {
  queue: number[];
  anchorCount: number;
} {
  // Prioritize 6 key anchor frames (0%, 20%, 40%, 60%, 80%, 100%) so hero renders immediately
  const anchorIndices: number[] = [];
  const seen = new Set<number>();

  for (let k = 0; k <= 5; k += 1) {
    const idx = Math.min(totalFrames - 1, Math.round((k / 5) * (totalFrames - 1)));
    if (!seen.has(idx)) {
      anchorIndices.push(idx);
      seen.add(idx);
    }
  }

  for (let i = 0; i < totalFrames; i += 8) {
    if (!seen.has(i)) {
      anchorIndices.push(i);
      seen.add(i);
    }
  }

  const remainingIndices: number[] = [];
  for (let i = 0; i < totalFrames; i += 1) {
    if (!seen.has(i)) {
      remainingIndices.push(i);
    }
  }

  return {
    queue: [...anchorIndices, ...remainingIndices],
    anchorCount: 6,
  };
}

export function getNearestBitmap(
  frames: (ImageBitmap | null)[],
  targetIndex: number,
): ImageBitmap | null {
  const exact = frames[targetIndex];
  if (exact) {
    return exact;
  }

  for (let offset = 1; offset < frames.length; offset += 1) {
    if (targetIndex - offset >= 0 && frames[targetIndex - offset]) {
      return frames[targetIndex - offset];
    }
    if (targetIndex + offset < frames.length && frames[targetIndex + offset]) {
      return frames[targetIndex + offset];
    }
  }

  return null;
}

export interface FramePreloaderState {
  framesRef: React.MutableRefObject<(ImageBitmap | null)[]>;
  progress: number;
  ready: boolean;
  allLoaded: boolean;
  error: string | null;
  retry: () => void;
}

export function useFramePreloader(totalFrames: number = TOTAL_FRAMES): FramePreloaderState {
  const framesRef = useRef<(ImageBitmap | null)[]>(new Array(totalFrames).fill(null));
  const [priorityProgress, setPriorityProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setError(null);
    setReady(false);
    setAllLoaded(false);
    setPriorityProgress(0);
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    framesRef.current = new Array(totalFrames).fill(null);

    const { queue, anchorCount } = buildPriorityQueue(totalFrames);
    let cursor = 0;
    let anchorDone = 0;
    let totalDone = 0;
    let failed = false;

    const runWorker = async () => {
      while (!cancelled && !failed) {
        const queuePos = cursor;
        cursor += 1;
        if (queuePos >= queue.length) {
          return;
        }

        const frameIndex = queue[queuePos];
        const isAnchor = queuePos < anchorCount;

        try {
          const bitmap = await loadBitmap(getFrameUrl(frameIndex));
          if (cancelled) {
            bitmap.close();
            return;
          }

          framesRef.current[frameIndex] = bitmap;
          totalDone += 1;

          if (isAnchor) {
            anchorDone += 1;
            const pct = Math.min(100, Math.round((anchorDone / anchorCount) * 100));
            setPriorityProgress(pct);
            if (anchorDone >= anchorCount) {
              setReady(true);
            }
          }

          if (totalDone === totalFrames) {
            setAllLoaded(true);
          }
        } catch (err) {
          if (!cancelled && !failed && isAnchor) {
            failed = true;
            const message =
              err instanceof Error ? err.message : 'Unable to load studio visuals.';
            setError(message);
          }
        }
      }
    };

    const workers = Array.from({ length: Math.min(WORKER_COUNT, queue.length) }, () =>
      runWorker(),
    );
    void Promise.all(workers);

    return () => {
      cancelled = true;
      for (const bitmap of framesRef.current) {
        bitmap?.close();
      }
      framesRef.current = new Array(totalFrames).fill(null);
    };
  }, [totalFrames, attempt]);

  return {
    framesRef,
    progress: priorityProgress,
    ready,
    allLoaded,
    error,
    retry,
  };
}
