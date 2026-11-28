export interface WaterQualityObservation {
  id: string
  location: string
  station: string
  date: string
  parameter: string
  value: number | string
  unit: string
  organization: string
  source: string
  latitude?: number
  longitude?: number
}

export interface CountryWaterData {
  country: string
  iso3: string
  safelyManagedDrinkingWater: number | null
  safelyManagedSanitation: number | null
  basicHandwashing: number | null
  year: number
  population: number | null
  source: string
}
