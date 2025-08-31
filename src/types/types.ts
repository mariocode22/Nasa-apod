export interface Astros {
  copyright?: string;
  date: string; 
  explanation: string;
  hdurl?: string;
  media_type: "image" | "video" | "other"; 
  service_version: "v1"; 
  title: string;
  url?: string;
}


export interface UseNasaApodsReturn {
  data: Astros[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}