import type { Shift } from '@dto/Shift'

const BASE_URL = 'https://mobile.handswork.pro/api'

export const getShiftsByCoords = async (latitude: number, longitude: number): Promise<Shift[]> => {
  const url = `${BASE_URL}/shifts/map-list-unauthorized??latitude=${encodeURIComponent(
    latitude,
  )}&longitude=${encodeURIComponent(longitude)}`
  const res = await fetch(url, { headers: { Accept: 'application/json' } })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Failed to get shifts by coords: ${res.status} ${text}`)
  }
  const data = await res.json()
  return data?.data ?? []
}
