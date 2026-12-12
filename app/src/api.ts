export interface Animal {
  id: string | number;
  name?: string;
  species?: string;
  kind?: string;
  story?: string;
  image?: string;
  adopted?: boolean;
  arrived?: string;
}

export interface ApiResponse {
  items: Animal[];
  next: string | null;
}

const API_BASE = 'https://vectorsigma.org/briefer/api/v1';
export const CUSTOMER = 5;
export const LIMIT = 6;

// The custom Error class for 429 handling
export class ApiError extends Error {
  status: number;
  retryAfter: number | null;

  constructor(status: number, message: string, wait: number | null) {
    super(message);
    this.status = status;
    this.retryAfter = wait;
  }
}

// The function that App.tsx imports
export async function getAnimals(page: number = 1): Promise<ApiResponse> {
  const res = await fetch(`${API_BASE}/items?customer=${CUSTOMER}&limit=${LIMIT}&page=${page}`);
  
  if (!res.ok) {
    const wait = Number(res.headers.get('Retry-After'));
    throw new ApiError(res.status, `HTTP ${res.status}`, wait > 0 ? wait : null);
  }
  
  return res.json();
}