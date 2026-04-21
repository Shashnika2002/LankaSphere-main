// This hook has been replaced by useLocations.tsx
// Kept for backward compatibility reference
import {
  SRI_LANKA_LOCATIONS,
  getProvinces,
  getDistricts,
  getSubAreas,
  getSubAreaCoords,
  formatLocation,
  formatFullLocation,
  getTouristHotspots,
} from '@/data/sriLankaLocations';

const useLocations = () => {
  return {
    provinces: getProvinces(),
    getDistricts,
    getSubAreas,
    getSubAreaCoords,
    formatLocation,
    formatFullLocation,
    getTouristHotspots,
    allLocations: SRI_LANKA_LOCATIONS,
  };
};

export default useLocations;
