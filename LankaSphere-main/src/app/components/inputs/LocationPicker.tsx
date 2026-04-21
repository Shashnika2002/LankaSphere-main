'use client';

import React, { useCallback, useMemo } from 'react';
import Select from 'react-select';
import {
  getProvinces,
  getDistricts,
  getSubAreas,
  getSubAreaCoords,
} from '@/data/sriLankaLocations';
import GoogleMapComponent from '@/app/components/GoogleMap';

interface LocationPickerProps {
  province: string;
  district: string;
  subArea: string;
  lat: number;
  lng: number;
  onChange: (data: {
    province: string;
    district: string;
    subArea: string;
    lat: number;
    lng: number;
  }) => void;
  showMap?: boolean;
}

const LocationPicker: React.FC<LocationPickerProps> = ({
  province,
  district,
  subArea,
  lat,
  lng,
  onChange,
  showMap = true,
}) => {
  const provinces = useMemo(
    () => getProvinces().map((p) => ({ value: p, label: p })),
    [],
  );
  const districts = useMemo(
    () =>
      province
        ? getDistricts(province).map((d) => ({ value: d, label: d }))
        : [],
    [province],
  );
  const subAreas = useMemo(
    () =>
      province && district
        ? getSubAreas(province, district).map((s) => ({
            value: s.name,
            label: s.name + (s.isTouristHotspot ? ' ⭐' : ''),
          }))
        : [],
    [province, district],
  );

  const handleProvinceChange = useCallback(
    (option: any) => {
      onChange({
        province: option?.value || '',
        district: '',
        subArea: '',
        lat: 7.8731,
        lng: 80.7718,
      });
    },
    [onChange],
  );

  const handleDistrictChange = useCallback(
    (option: any) => {
      onChange({
        province,
        district: option?.value || '',
        subArea: '',
        lat,
        lng,
      });
    },
    [onChange, province, lat, lng],
  );

  const handleSubAreaChange = useCallback(
    (option: any) => {
      const coords = option?.value
        ? getSubAreaCoords(province, district, option.value)
        : null;
      onChange({
        province,
        district,
        subArea: option?.value || '',
        lat: coords?.lat || lat,
        lng: coords?.lng || lng,
      });
    },
    [onChange, province, district, lat, lng],
  );

  const handleMapClick = useCallback(
    (newLat: number, newLng: number) => {
      onChange({ province, district, subArea, lat: newLat, lng: newLng });
    },
    [onChange, province, district, subArea],
  );

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Province
        </label>
        <Select
          placeholder="Select Province"
          isClearable
          options={provinces}
          value={province ? { value: province, label: province } : null}
          onChange={handleProvinceChange}
          classNames={{
            control: () => 'border-2 rounded-md',
            input: () => 'text-lg',
            option: () => 'text-lg',
          }}
          theme={(theme) => ({
            ...theme,
            borderRadius: 6,
            colors: {
              ...theme.colors,
              primary: '#22c55e',
              primary25: '#dcfce7',
            },
          })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          District
        </label>
        <Select
          placeholder="Select District"
          isClearable
          isDisabled={!province}
          options={districts}
          value={district ? { value: district, label: district } : null}
          onChange={handleDistrictChange}
          classNames={{
            control: () => 'border-2 rounded-md',
            input: () => 'text-lg',
            option: () => 'text-lg',
          }}
          theme={(theme) => ({
            ...theme,
            borderRadius: 6,
            colors: {
              ...theme.colors,
              primary: '#22c55e',
              primary25: '#dcfce7',
            },
          })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Area{' '}
          {subAreas.length > 0 && (
            <span className="text-gray-400">(⭐ = tourist hotspot)</span>
          )}
        </label>
        <Select
          placeholder="Select Area"
          isClearable
          isDisabled={!district}
          options={subAreas}
          value={subArea ? { value: subArea, label: subArea } : null}
          onChange={handleSubAreaChange}
          classNames={{
            control: () => 'border-2 rounded-md',
            input: () => 'text-lg',
            option: () => 'text-lg',
          }}
          theme={(theme) => ({
            ...theme,
            borderRadius: 6,
            colors: {
              ...theme.colors,
              primary: '#22c55e',
              primary25: '#dcfce7',
            },
          })}
        />
      </div>

      {showMap && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pin Location on Map (click to adjust)
          </label>
          <GoogleMapComponent
            center={{ lat: lat || 7.8731, lng: lng || 80.7718 }}
            zoom={subArea ? 14 : district ? 10 : 8}
            markers={lat && lng ? [{ lat, lng }] : []}
            draggable
            onClick={handleMapClick}
            onMarkerDragEnd={handleMapClick}
            height="300px"
          />
        </div>
      )}
    </div>
  );
};

export default LocationPicker;
