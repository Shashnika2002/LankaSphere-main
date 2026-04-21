'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { VEHICLE_CATEGORIES, EXPERIENCE_CATEGORIES } from '@/lib/constants';
import CategoryBox from '../CategoryBox';
import Container from '../Container';

const Categories = () => {
  const params = useSearchParams();
  const category = params?.get('category');
  const pathname = usePathname();
  const isMainPage = pathname === '/' || pathname === '/search';

  const [activeTab, setActiveTab] = useState<'vehicles' | 'experiences'>(
    'vehicles',
  );

  if (!isMainPage) {
    return null;
  }

  const currentCategories =
    activeTab === 'vehicles' ? VEHICLE_CATEGORIES : EXPERIENCE_CATEGORIES;

  return (
    <Container>
      {/* Tabs */}
      <div className="flex gap-6 pt-3 border-b">
        <button
          onClick={() => setActiveTab('vehicles')}
          className={`pb-2 text-sm font-semibold transition border-b-2 ${
            activeTab === 'vehicles'
              ? 'border-primary-500 text-primary-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Vehicles
        </button>
        <button
          onClick={() => setActiveTab('experiences')}
          className={`pb-2 text-sm font-semibold transition border-b-2 ${
            activeTab === 'experiences'
              ? 'border-accent-600 text-accent-700'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Experiences
        </button>
      </div>

      {/* Category row */}
      <div className="pt-3 pb-1 flex flex-row items-center justify-start gap-4 overflow-x-auto">
        {currentCategories.map((item) => (
          <CategoryBox
            key={item.label}
            label={item.label}
            icon={item.icon}
            selected={category === item.label}
          />
        ))}
      </div>
    </Container>
  );
};

export default Categories;
