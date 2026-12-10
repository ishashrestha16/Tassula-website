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