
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
}
