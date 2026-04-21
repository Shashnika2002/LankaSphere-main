'use client';

import React, { useMemo } from 'react';
import Select from 'react-select';

import {
  getProvinces,
  getDistricts,
  getSubAreas,
} from '@/data/sriLankaLocations';

interface LocationFilterProps {
  province?: string;
  district?: string;
  subArea?: string;
  onProvinceChange: (value?: string) => void;
  onDistrictChange: (value?: string) => void;
  onSubAreaChange: (value?: string) => void;
  compact?: boolean;
}

const LocationFilter: React.FC<LocationFilterProps> = ({
  province,
  district,
  subArea,
  onProvinceChange,
  onDistrictChange,
  onSubAreaChange,
  compact = false,
}) => {
  const provinceOptions = useMemo(
    () =>
      getProvinces().map((p) => ({
        value: p,
        label: p,
      })),
    [],
  );

  const districtOptions = useMemo(() => {
    if (!province) return [];
    return getDistricts(province).map((d) => ({
      value: d,
      label: d,
    }));
  }, [province]);

  const subAreaOptions = useMemo(() => {
    if (!province || !district) return [];
    return getSubAreas(province, district).map((s) => ({
      value: s.name,
      label: `${s.name}${s.isTouristHotspot ? ' ⭐' : ''}`,
    }));
  }, [province, district]);

  const selectStyles = {
    control: (base: any) => ({
      ...base,
      borderColor: '#e5e7eb',
      '&:hover': { borderColor: '#22c55e' },
      ...(compact ? { minHeight: '36px' } : {}),
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected
        ? '#22c55e'
        : state.isFocused
          ? '#dcfce7'
          : 'white',
      color: state.isSelected ? 'white' : '#333',
    }),
  };

  return (
    <div
      className={`grid gap-2 ${compact ? 'grid-cols-3' : 'grid-cols-1 md:grid-cols-3'}`}
    >
      <Select
        placeholder="Province"
        options={provinceOptions}
        value={provinceOptions.find((o) => o.value === province) || null}
        onChange={(val) => {
          onProvinceChange(val?.value);
          onDistrictChange(undefined);
          onSubAreaChange(undefined);
        }}
        isClearable
        styles={selectStyles}
      />
      <Select
        placeholder="District"
        options={districtOptions}
        value={districtOptions.find((o) => o.value === district) || null}
        onChange={(val) => {
          onDistrictChange(val?.value);
          onSubAreaChange(undefined);
        }}
        isClearable
        isDisabled={!province}
        styles={selectStyles}
      />
      <Select
        placeholder="Sub Area"
        options={subAreaOptions}
        value={subAreaOptions.find((o) => o.value === subArea) || null}
        onChange={(val) => onSubAreaChange(val?.value)}
        isClearable
        isDisabled={!district}
        styles={selectStyles}
      />
    </div>
  );
};

export default LocationFilter;
