
<<<<<<< HEAD
const API_BASE = 'https://vectorsigma.org/briefer/api/v1';

const MY_CUSTOMER_NUMBER = 5;

export type Animal = {
  id: number;
  name: string;
  species?: string;
  kind?: string;
  story?: string;
  image?: string;
  adopted?: boolean;
  arrived?: string;
};

export async function getAnimals() {
  const url = `${API_BASE}/items?customer=${MY_CUSTOMER_NUMBER}&limit=6`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to load animals');
  }

  const data = await response.json();

  return data.items.filter((animal: Animal) => animal.adopted !== true);
=======
const API_BASE = 'https://vectorsigma.org/briefer/api/v1'

const MY_CUSTOMER_NUMBER = 5

export type Animal = {
  id?: number | string
  name: string
  species?: string
  kind?: string
  story?: string
  image?: string
  adopted?: boolean
  arrived?: string
}

type AnimalResponse = {
  items: Animal[]
  next?: string
}

export async function getAnimals(cursor?: string) {
  let url = `${API_BASE}/items?customer=${MY_CUSTOMER_NUMBER}&limit=6`

  if (cursor) {
    url += `&cursor=${encodeURIComponent(cursor)}`
  }

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Failed to load animals')
  }

  const data: AnimalResponse = await response.json()

  return {
    animals: data.items.filter((animal) => animal.adopted !== true),
    next: data.next || undefined,
  }
>>>>>>> e6f49aae0535b6559be135a9ac328e23154bc505
}
