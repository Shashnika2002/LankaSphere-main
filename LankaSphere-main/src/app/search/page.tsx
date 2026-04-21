'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import Container from '@/app/components/Container';
import ListingCard from '@/app/components/listings/ListingCard';
import EmptyState from '@/app/components/EmptyState';
import Loader from '@/app/components/Loader';
import LocationFilter from '@/app/components/inputs/LocationFilter';

import { Listing, SearchFilters } from '@/app/types';
import { searchListings } from '@/lib/services/searchService';

const SearchPage = () => {
  const params = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const filters: SearchFilters = {};
        const listingType = params?.get('listingType');
        const province = params?.get('province');
        const district = params?.get('district');
        const subArea = params?.get('subArea');
        const startDate = params?.get('startDate');
        const endDate = params?.get('endDate');
        const category = params?.get('category');

        if (listingType === 'vehicle' || listingType === 'experience') {
          filters.listingType = listingType;
        }
        if (province) filters.province = province;
        if (district) filters.district = district;
        if (subArea) filters.subArea = subArea;
        if (startDate) filters.startDate = startDate;
        if (endDate) filters.endDate = endDate;
        if (category) filters.category = category;

        const result = await searchListings(filters);
        setListings(result.items);
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [params]);

  if (loading) {
    return <Loader />;
  }

  return (
    <Container>
      <div className="pt-24">
        <h1 className="text-2xl font-bold mb-4">Search Results</h1>
        <div className="mb-6">
          <LocationFilter
            province={params?.get('province') || undefined}
            district={params?.get('district') || undefined}
            subArea={params?.get('subArea') || undefined}
            onProvinceChange={() => {}}
            onDistrictChange={() => {}}
            onSubAreaChange={() => {}}
          />
        </div>
        {listings.length === 0 ? (
          <EmptyState
            title="No results found"
            subtitle="Try adjusting your search filters"
            showReset
          />
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-4">
              {listings.length} results found
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {listings.map((listing) => (
                <ListingCard key={listing.id} data={listing} />
              ))}
            </div>
          </>
        )}
      </div>
    </Container>
  );
};

export default SearchPage;
