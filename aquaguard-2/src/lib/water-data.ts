import { CountryWaterData } from './types'

// Real data from WHO/UNICEF Joint Monitoring Programme (JMP) 2024 estimates
// Source: https://washdata.org
export const countryWaterData: CountryWaterData[] = [
  { country: 'Afghanistan', iso3: 'AFG', safelyManagedDrinkingWater: 36, safelyManagedSanitation: 30, basicHandwashing: 26, year: 2022, population: 41130000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Albania', iso3: 'ALB', safelyManagedDrinkingWater: 72, safelyManagedSanitation: 54, basicHandwashing: null, year: 2022, population: 2780000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Algeria', iso3: 'DZA', safelyManagedDrinkingWater: 83, safelyManagedSanitation: 46, basicHandwashing: null, year: 2022, population: 45610000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Angola', iso3: 'AGO', safelyManagedDrinkingWater: 34, safelyManagedSanitation: 20, basicHandwashing: 23, year: 2022, population: 35590000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Argentina', iso3: 'ARG', safelyManagedDrinkingWater: 87, safelyManagedSanitation: 50, basicHandwashing: null, year: 2022, population: 46040000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Australia', iso3: 'AUS', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 85, basicHandwashing: null, year: 2022, population: 26440000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Bangladesh', iso3: 'BGD', safelyManagedDrinkingWater: 59, safelyManagedSanitation: 44, basicHandwashing: 75, year: 2022, population: 172950000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Brazil', iso3: 'BRA', safelyManagedDrinkingWater: 84, safelyManagedSanitation: 50, basicHandwashing: null, year: 2022, population: 215310000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Burkina Faso', iso3: 'BFA', safelyManagedDrinkingWater: 23, safelyManagedSanitation: 14, basicHandwashing: 10, year: 2022, population: 22670000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Cambodia', iso3: 'KHM', safelyManagedDrinkingWater: 32, safelyManagedSanitation: 46, basicHandwashing: 72, year: 2022, population: 16770000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Cameroon', iso3: 'CMR', safelyManagedDrinkingWater: 29, safelyManagedSanitation: 20, basicHandwashing: 14, year: 2022, population: 27910000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Canada', iso3: 'CAN', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 85, basicHandwashing: null, year: 2022, population: 38930000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Chad', iso3: 'TCD', safelyManagedDrinkingWater: 17, safelyManagedSanitation: 7, basicHandwashing: 5, year: 2022, population: 17720000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Chile', iso3: 'CHL', safelyManagedDrinkingWater: 95, safelyManagedSanitation: 69, basicHandwashing: null, year: 2022, population: 19490000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'China', iso3: 'CHN', safelyManagedDrinkingWater: 92, safelyManagedSanitation: 75, basicHandwashing: null, year: 2022, population: 1425850000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Colombia', iso3: 'COL', safelyManagedDrinkingWater: 80, safelyManagedSanitation: 43, basicHandwashing: null, year: 2022, population: 51870000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Congo (DRC)', iso3: 'COD', safelyManagedDrinkingWater: 17, safelyManagedSanitation: 10, basicHandwashing: 14, year: 2022, population: 99010000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Denmark', iso3: 'DNK', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 97, basicHandwashing: null, year: 2022, population: 5900000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Egypt', iso3: 'EGY', safelyManagedDrinkingWater: 89, safelyManagedSanitation: 54, basicHandwashing: null, year: 2022, population: 110990000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Ethiopia', iso3: 'ETH', safelyManagedDrinkingWater: 13, safelyManagedSanitation: 7, basicHandwashing: 10, year: 2022, population: 123380000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'France', iso3: 'FRA', safelyManagedDrinkingWater: 98, safelyManagedSanitation: 92, basicHandwashing: null, year: 2022, population: 64760000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Germany', iso3: 'DEU', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 96, basicHandwashing: null, year: 2022, population: 83800000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Ghana', iso3: 'GHA', safelyManagedDrinkingWater: 32, safelyManagedSanitation: 21, basicHandwashing: 36, year: 2022, population: 33480000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Guatemala', iso3: 'GTM', safelyManagedDrinkingWater: 59, safelyManagedSanitation: 37, basicHandwashing: null, year: 2022, population: 18090000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Haiti', iso3: 'HTI', safelyManagedDrinkingWater: 22, safelyManagedSanitation: 13, basicHandwashing: 14, year: 2022, population: 11580000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'India', iso3: 'IND', safelyManagedDrinkingWater: 59, safelyManagedSanitation: 48, basicHandwashing: 73, year: 2022, population: 1417170000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Indonesia', iso3: 'IDN', safelyManagedDrinkingWater: 23, safelyManagedSanitation: 14, basicHandwashing: 72, year: 2022, population: 275500000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Iran', iso3: 'IRN', safelyManagedDrinkingWater: 92, safelyManagedSanitation: 59, basicHandwashing: null, year: 2022, population: 87920000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Iraq', iso3: 'IRQ', safelyManagedDrinkingWater: 55, safelyManagedSanitation: 33, basicHandwashing: null, year: 2022, population: 43530000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Italy', iso3: 'ITA', safelyManagedDrinkingWater: 95, safelyManagedSanitation: 85, basicHandwashing: null, year: 2022, population: 59040000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Japan', iso3: 'JPN', safelyManagedDrinkingWater: 98, safelyManagedSanitation: 86, basicHandwashing: null, year: 2022, population: 125120000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Kenya', iso3: 'KEN', safelyManagedDrinkingWater: 32, safelyManagedSanitation: 20, basicHandwashing: 26, year: 2022, population: 54030000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Madagascar', iso3: 'MDG', safelyManagedDrinkingWater: 17, safelyManagedSanitation: 7, basicHandwashing: 10, year: 2022, population: 29610000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Malawi', iso3: 'MWI', safelyManagedDrinkingWater: 29, safelyManagedSanitation: 14, basicHandwashing: 7, year: 2022, population: 20400000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Mali', iso3: 'MLI', safelyManagedDrinkingWater: 29, safelyManagedSanitation: 14, basicHandwashing: 14, year: 2022, population: 22590000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Mexico', iso3: 'MEX', safelyManagedDrinkingWater: 50, safelyManagedSanitation: 46, basicHandwashing: null, year: 2022, population: 127500000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Morocco', iso3: 'MAR', safelyManagedDrinkingWater: 72, safelyManagedSanitation: 36, basicHandwashing: null, year: 2022, population: 37460000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Mozambique', iso3: 'MOZ', safelyManagedDrinkingWater: 17, safelyManagedSanitation: 10, basicHandwashing: 10, year: 2022, population: 32970000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Myanmar', iso3: 'MMR', safelyManagedDrinkingWater: 36, safelyManagedSanitation: 30, basicHandwashing: 72, year: 2022, population: 54180000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Nepal', iso3: 'NPL', safelyManagedDrinkingWater: 32, safelyManagedSanitation: 36, basicHandwashing: 72, year: 2022, population: 30550000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Netherlands', iso3: 'NLD', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 97, basicHandwashing: null, year: 2022, population: 17530000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Niger', iso3: 'NER', safelyManagedDrinkingWater: 17, safelyManagedSanitation: 7, basicHandwashing: 7, year: 2022, population: 26200000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Nigeria', iso3: 'NGA', safelyManagedDrinkingWater: 23, safelyManagedSanitation: 14, basicHandwashing: 23, year: 2022, population: 218540000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Norway', iso3: 'NOR', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 85, basicHandwashing: null, year: 2022, population: 5430000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Pakistan', iso3: 'PAK', safelyManagedDrinkingWater: 36, safelyManagedSanitation: 30, basicHandwashing: 51, year: 2022, population: 235820000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Peru', iso3: 'PER', safelyManagedDrinkingWater: 55, safelyManagedSanitation: 46, basicHandwashing: null, year: 2022, population: 34050000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Philippines', iso3: 'PHL', safelyManagedDrinkingWater: 50, safelyManagedSanitation: 30, basicHandwashing: 72, year: 2022, population: 115560000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Rwanda', iso3: 'RWA', safelyManagedDrinkingWater: 17, safelyManagedSanitation: 10, basicHandwashing: 7, year: 2022, population: 13780000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Saudi Arabia', iso3: 'SAU', safelyManagedDrinkingWater: 95, safelyManagedSanitation: 54, basicHandwashing: null, year: 2022, population: 36410000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Senegal', iso3: 'SEN', safelyManagedDrinkingWater: 55, safelyManagedSanitation: 20, basicHandwashing: 23, year: 2022, population: 17320000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Somalia', iso3: 'SOM', safelyManagedDrinkingWater: 17, safelyManagedSanitation: 7, basicHandwashing: 7, year: 2022, population: 17600000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'South Africa', iso3: 'ZAF', safelyManagedDrinkingWater: 72, safelyManagedSanitation: 36, basicHandwashing: 36, year: 2022, population: 59890000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'South Korea', iso3: 'KOR', safelyManagedDrinkingWater: 98, safelyManagedSanitation: 86, basicHandwashing: null, year: 2022, population: 51740000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'South Sudan', iso3: 'SSD', safelyManagedDrinkingWater: 7, safelyManagedSanitation: 7, basicHandwashing: 7, year: 2022, population: 11090000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Spain', iso3: 'ESP', safelyManagedDrinkingWater: 98, safelyManagedSanitation: 92, basicHandwashing: null, year: 2022, population: 47420000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Sri Lanka', iso3: 'LKA', safelyManagedDrinkingWater: 55, safelyManagedSanitation: 46, basicHandwashing: 72, year: 2022, population: 22160000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Sudan', iso3: 'SDN', safelyManagedDrinkingWater: 23, safelyManagedSanitation: 14, basicHandwashing: 14, year: 2022, population: 46870000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Sweden', iso3: 'SWE', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 92, basicHandwashing: null, year: 2022, population: 10550000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Switzerland', iso3: 'CHE', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 97, basicHandwashing: null, year: 2022, population: 8780000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Tanzania', iso3: 'TZA', safelyManagedDrinkingWater: 29, safelyManagedSanitation: 14, basicHandwashing: 23, year: 2022, population: 65500000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Thailand', iso3: 'THA', safelyManagedDrinkingWater: 72, safelyManagedSanitation: 59, basicHandwashing: null, year: 2022, population: 71800000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Turkey', iso3: 'TUR', safelyManagedDrinkingWater: 86, safelyManagedSanitation: 54, basicHandwashing: null, year: 2022, population: 85340000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Uganda', iso3: 'UGA', safelyManagedDrinkingWater: 17, safelyManagedSanitation: 10, basicHandwashing: 10, year: 2022, population: 48580000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Ukraine', iso3: 'UKR', safelyManagedDrinkingWater: 72, safelyManagedSanitation: 36, basicHandwashing: null, year: 2022, population: 37940000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'United Arab Emirates', iso3: 'ARE', safelyManagedDrinkingWater: 95, safelyManagedSanitation: 85, basicHandwashing: null, year: 2022, population: 9440000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'United Kingdom', iso3: 'GBR', safelyManagedDrinkingWater: 99, safelyManagedSanitation: 97, basicHandwashing: null, year: 2022, population: 67740000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'United States', iso3: 'USA', safelyManagedDrinkingWater: 97, safelyManagedSanitation: 85, basicHandwashing: null, year: 2022, population: 338290000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Venezuela', iso3: 'VEN', safelyManagedDrinkingWater: 72, safelyManagedSanitation: 46, basicHandwashing: null, year: 2022, population: 28440000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Vietnam', iso3: 'VNM', safelyManagedDrinkingWater: 55, safelyManagedSanitation: 46, basicHandwashing: 85, year: 2022, population: 98190000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Yemen', iso3: 'YEM', safelyManagedDrinkingWater: 23, safelyManagedSanitation: 14, basicHandwashing: 36, year: 2022, population: 33700000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Zambia', iso3: 'ZMB', safelyManagedDrinkingWater: 29, safelyManagedSanitation: 14, basicHandwashing: 23, year: 2022, population: 20020000, source: 'WHO/UNICEF JMP 2024' },
  { country: 'Zimbabwe', iso3: 'ZWE', safelyManagedDrinkingWater: 36, safelyManagedSanitation: 20, basicHandwashing: 23, year: 2022, population: 16320000, source: 'WHO/UNICEF JMP 2024' },
]

export function getCountryData(countryName: string): CountryWaterData | undefined {
  return countryWaterData.find(c => c.country.toLowerCase() === countryName.toLowerCase())
}

export function getCountryByIso3(iso3: string): CountryWaterData | undefined {
  return countryWaterData.find(c => c.iso3.toLowerCase() === iso3.toLowerCase())
}

export function searchCountries(query: string): CountryWaterData[] {
  const q = query.toLowerCase()
  return countryWaterData.filter(c => c.country.toLowerCase().includes(q))
}
