/**
 * LaHIM Core - Shared Interfaces and Models
 *
 * This package exports shared types, schemas, and standards
 * used across the LaHIM platform.
 */

// Type definitions for LOINC codes
export interface LOINCCode {
  coding: string
  text: string
}

// Lazy load LOINC codes (file is too large to import directly)
let loincCodesCache: LOINCCode[] | null = null

function getLOINCCodes(): LOINCCode[] {
  if (!loincCodesCache) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    loincCodesCache = require('./standards/loinc.json') as LOINCCode[]
  }
  return loincCodesCache
}

// Helper function to search LOINC codes
export function searchLOINC(query: string, limit: number = 50): LOINCCode[] {
  const loinc = getLOINCCodes()
  const lowerQuery = query.toLowerCase()
  
  return loinc
    .filter((item) => 
      item.coding?.toLowerCase().includes(lowerQuery) ||
      item.text?.toLowerCase().includes(lowerQuery)
    )
    .slice(0, limit)
}

// Helper function to get LOINC code by coding value
export function getLOINCByCode(coding: string): LOINCCode | undefined {
  const loinc = getLOINCCodes()
  return loinc.find((item) => item.coding === coding)
}

// Export schemas
export { default as nameSchema } from './schemas/name.json'

