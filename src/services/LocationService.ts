import GetLocation, { type Location } from 'react-native-get-location'

export const getCurrentPosition = async (): Promise<Location> =>
  await GetLocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 15000 })
