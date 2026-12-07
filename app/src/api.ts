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

export async function getAnimals(): Promise<Animal[]> {
  const url = `${API_BASE}/items?customer=${MY_CUSTOMER_NUMBER}&limit=6`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Failed to load animals')
  }

  const data = await response.json()

  return data.items.filter((animal: Animal) => animal.adopted !== true)
}