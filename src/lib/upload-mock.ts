export interface SignedUrlRequest {
  filename: string;
  contentType: string;
  lectureId: string;
}

export interface SignedUrlResponse {
  signedUrl: string;
  fileUrl: string;
}

export async function requestSignedUrl(req: SignedUrlRequest): Promise<SignedUrlResponse> {
  // Simulate POST /api/upload/request
  await new Promise((r) => setTimeout(r, 350));
  const key = `${req.lectureId}-${Date.now()}-${encodeURIComponent(req.filename)}`;
  return {
    signedUrl: `https://mock-s3.local/upload/${key}?X-Amz-Signature=mock`,
    fileUrl: `https://mock-s3.local/videos/${key}`,
  };
}

export interface UploadHandle {
  promise: Promise<void>;
  cancel: () => void;
}

export function uploadToS3(
  file: File,
  _signedUrl: string,
  onProgress: (pct: number) => void
): UploadHandle {
  let canceled = false;
  let timer: ReturnType<typeof setInterval> | null = null;

  const promise = new Promise<void>((resolve, reject) => {
    let progress = 0;
    // Step size scales with file size to feel realistic
    const sizeMb = Math.max(1, file.size / (1024 * 1024));
    const tickMs = 120;
    const totalMs = Math.min(15000, 1500 + sizeMb * 250);
    const step = (tickMs / totalMs) * 100;

    timer = setInterval(() => {
      if (canceled) {
        if (timer) clearInterval(timer);
        reject(new Error("Upload canceled"));
        return;
      }
      // Random small failure chance (~2%) to exercise retry — disabled for smooth demo
      progress = Math.min(100, progress + step * (0.7 + Math.random() * 0.6));
      onProgress(Math.floor(progress));
      if (progress >= 100) {
        if (timer) clearInterval(timer);
        resolve();
      }
    }, tickMs);
  });

  return {
    promise,
    cancel: () => {
      canceled = true;
      if (timer) clearInterval(timer);
    },
  };
}