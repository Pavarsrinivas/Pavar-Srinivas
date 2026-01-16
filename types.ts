
export interface ImageState {
  original: string | null;
  result: string | null;
  loading: boolean;
  error: string | null;
}

export interface ColorizeProgress {
  status: 'idle' | 'uploading' | 'processing' | 'done' | 'error';
  message: string;
}
