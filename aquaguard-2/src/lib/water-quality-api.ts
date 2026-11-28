import { WaterQualityObservation } from './types'

const WQP_BASE = 'https://www.waterqualitydata.us'

export interface WQPSearchParams {
  statecode?: string
  countrycode?: string
  siteid?: string
  characteristicName?: string
  startDateLo?: string
  startDateHi?: string
  mimeType?: string
  zip?: string
  sorted?: string
  dataProfile?: string
}

export async function fetchWaterQualityData(params: WQPSearchParams): Promise<WaterQualityObservation[]> {
  try {
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value) searchParams.set(key, value)
    })
    searchParams.set('mimeType', 'application/json')
    searchParams.set('dataProfile', 'narrowResult')
    searchParams.set('sorted', 'yes')

    const url = `${WQP_BASE}/data/Result/search?${searchParams.toString()}`
    const response = await fetch(url, {
      headers: { 'Accept': 'application/json' },
      next: { revalidate: 3600 }
    })

    if (!response.ok) {
      throw new Error(`WQP API error: ${response.status}`)
    }

    const data = await response.json()
    return (data || []).slice(0, 100).map((item: Record<string, unknown>) => ({
      id: String(item.ActivityIdentifier || item.ResultIdentifier || Math.random()),
      location: String(item.MonitoringLocationName || 'Unknown Location'),
      station: String(item.MonitoringLocationIdentifier || ''),
      date: String(item.ActivityStartDate || ''),
      parameter: String(item.CharacteristicName || ''),
      value: (item.ResultMeasureValue as string | number) || 'Not reported',
      unit: String((item as Record<string, unknown>)['ResultMeasure/MeasureUnitCode'] || ''),
      organization: String(item.OrganizationFormalName || ''),
      source: 'EPA/USGS Water Quality Portal',
    }))
  } catch (error) {
    console.error('Error fetching WQP data:', error)
    return []
  }
}

export const sampleMonitoringStations = [
  { id: 'USGS-01646500', name: 'Potomac River at Chain Bridge, Washington DC', lat: 38.9299, lon: -77.1153, org: 'USGS' },
  { id: 'USGS-05586100', name: 'Illinois River at Valley City, IL', lat: 39.6936, lon: -90.6467, org: 'USGS' },
  { id: 'USGS-09380000', name: 'Colorado River at Lees Ferry, AZ', lat: 36.8647, lon: -111.5876, org: 'USGS' },
  { id: 'USGS-02336000', name: 'Chattahoochee River at Atlanta, GA', lat: 33.8792, lon: -84.4328, org: 'USGS' },
  { id: 'USGS-05420500', name: 'Mississippi River at Clinton, IA', lat: 41.7813, lon: -90.2518, org: 'USGS' },
  { id: 'USGS-12340000', name: 'Clark Fork at Missoula, MT', lat: 46.8686, lon: -114.0859, org: 'USGS' },
  { id: 'USGS-01184000', name: 'Connecticut River at Thompsonville, CT', lat: 41.9906, lon: -72.6064, org: 'USGS' },
  { id: 'USGS-03274000', name: 'Great Miami River at Hamilton, OH', lat: 39.3942, lon: -84.5569, org: 'USGS' },
]

export const waterQualityParameters = [
  { name: 'pH', description: 'Measures acidity or alkalinity of water on a scale of 0-14. Pure water has a pH of 7. The WHO guideline for drinking water pH is 6.5-8.5.', safeRange: '6.5 - 8.5', unit: 'standard units', icon: '⚗️' },
  { name: 'Turbidity', description: 'Measures cloudiness caused by suspended particles such as silt, clay, algae, and microorganisms. High turbidity can indicate potential contamination and reduces disinfection effectiveness.', safeRange: '< 1 NTU (WHO guideline)', unit: 'NTU', icon: '🌊' },
  { name: 'Dissolved Oxygen', description: 'The amount of oxygen dissolved in water, essential for aquatic life. Low dissolved oxygen can indicate pollution or excessive organic matter decomposition.', safeRange: '> 5 mg/L for healthy aquatic ecosystems', unit: 'mg/L', icon: '💨' },
  { name: 'Nitrate', description: 'A nutrient that can enter water from agricultural runoff, wastewater, and natural sources. Excessive nitrate can cause health problems, particularly in infants (methemoglobinemia).', safeRange: '< 50 mg/L (WHO guideline)', unit: 'mg/L', icon: '🌿' },
  { name: 'Temperature', description: 'Water temperature affects dissolved oxygen levels, chemical reactions, and aquatic organism metabolism. Elevated temperatures can stress ecosystems and reduce oxygen capacity.', safeRange: 'Varies by ecosystem', unit: '°C', icon: '🌡️' },
  { name: 'Conductivity', description: 'Measures the ability of water to conduct electrical current, which indicates the concentration of dissolved ions. Higher conductivity may indicate more dissolved minerals or contaminants.', safeRange: 'Varies by water body type', unit: 'µS/cm', icon: '⚡' },
]
