export interface SubArea {
  name: string;
  isTouristHotspot?: boolean;
  lat?: number;
  lng?: number;
}

export interface District {
  name: string;
  subAreas: SubArea[];
}

export interface Province {
  name: string;
  districts: District[];
}

export const SRI_LANKA_LOCATIONS: Province[] = [
  {
    name: 'Western Province',
    districts: [
      {
        name: 'Colombo',
        subAreas: [
          {
            name: 'Colombo Fort',
            isTouristHotspot: true,
            lat: 6.9344,
            lng: 79.8428,
          },
          {
            name: 'Colombo 07',
            isTouristHotspot: true,
            lat: 6.9147,
            lng: 79.8636,
          },
          { name: 'Kollupitiya', lat: 6.9108, lng: 79.8487 },
          { name: 'Bambalapitiya', lat: 6.8937, lng: 79.8558 },
          { name: 'Wellawatte', lat: 6.8746, lng: 79.8607 },
          { name: 'Pettah', isTouristHotspot: true, lat: 6.9381, lng: 79.8508 },
          { name: 'Borella', lat: 6.923, lng: 79.8726 },
          {
            name: 'Dehiwala-Mount Lavinia',
            isTouristHotspot: true,
            lat: 6.8365,
            lng: 79.8653,
          },
          { name: 'Moratuwa', lat: 6.7729, lng: 79.8821 },
          { name: 'Sri Jayawardenepura Kotte', lat: 6.8868, lng: 79.9185 },
          { name: 'Rajagiriya', lat: 6.9067, lng: 79.8984 },
          { name: 'Nugegoda', lat: 6.8631, lng: 79.8887 },
          { name: 'Maharagama', lat: 6.848, lng: 79.9264 },
          { name: 'Kaduwela', lat: 6.931, lng: 79.9834 },
          { name: 'Piliyandala', lat: 6.8006, lng: 79.9224 },
          { name: 'Homagama', lat: 6.841, lng: 80.0013 },
        ],
      },
      {
        name: 'Gampaha',
        subAreas: [
          { name: 'Gampaha', lat: 7.0917, lng: 80.0 },
          {
            name: 'Negombo',
            isTouristHotspot: true,
            lat: 7.2094,
            lng: 79.8382,
          },
          { name: 'Katunayake', lat: 7.1694, lng: 79.8847 },
          { name: 'Wattala', lat: 6.9892, lng: 79.8892 },
          { name: 'Ja-Ela', lat: 7.0748, lng: 79.8916 },
          { name: 'Kadawatha', lat: 6.9806, lng: 79.9495 },
          {
            name: 'Kelaniya',
            isTouristHotspot: true,
            lat: 6.9553,
            lng: 79.9195,
          },
          { name: 'Minuwangoda', lat: 7.1772, lng: 79.9543 },
          { name: 'Nittambuwa', lat: 7.1604, lng: 80.1138 },
        ],
      },
      {
        name: 'Kalutara',
        subAreas: [
          {
            name: 'Kalutara',
            isTouristHotspot: true,
            lat: 6.5833,
            lng: 79.9607,
          },
          { name: 'Panadura', lat: 6.713, lng: 79.9042 },
          {
            name: 'Wadduwa',
            isTouristHotspot: true,
            lat: 6.6339,
            lng: 79.9333,
          },
          {
            name: 'Beruwala',
            isTouristHotspot: true,
            lat: 6.4789,
            lng: 79.9826,
          },
          {
            name: 'Aluthgama',
            isTouristHotspot: true,
            lat: 6.4327,
            lng: 80.0011,
          },
          { name: 'Bentota', isTouristHotspot: true, lat: 6.4262, lng: 80.0 },
          { name: 'Horana', lat: 6.7164, lng: 80.0623 },
        ],
      },
    ],
  },
  {
    name: 'Central Province',
    districts: [
      {
        name: 'Kandy',
        subAreas: [
          {
            name: 'Kandy City',
            isTouristHotspot: true,
            lat: 7.2906,
            lng: 80.6337,
          },
          {
            name: 'Peradeniya',
            isTouristHotspot: true,
            lat: 7.2711,
            lng: 80.5942,
          },
          { name: 'Katugastota', lat: 7.3225, lng: 80.6179 },
          { name: 'Kundasale', lat: 7.2899, lng: 80.6919 },
          {
            name: 'Kadugannawa',
            isTouristHotspot: true,
            lat: 7.2551,
            lng: 80.5247,
          },
          { name: 'Gampola', lat: 7.1626, lng: 80.5744 },
          { name: 'Nawalapitiya', lat: 7.0575, lng: 80.5369 },
          { name: 'Teldeniya', lat: 7.3271, lng: 80.7642 },
        ],
      },
      {
        name: 'Matale',
        subAreas: [
          { name: 'Matale', lat: 7.4675, lng: 80.6234 },
          {
            name: 'Dambulla',
            isTouristHotspot: true,
            lat: 7.8686,
            lng: 80.6517,
          },
          {
            name: 'Sigiriya',
            isTouristHotspot: true,
            lat: 7.9572,
            lng: 80.7603,
          },
          { name: 'Naula', lat: 7.6912, lng: 80.658 },
          { name: 'Rattota', lat: 7.5197, lng: 80.6811 },
        ],
      },
      {
        name: 'Nuwara Eliya',
        subAreas: [
          {
            name: 'Nuwara Eliya',
            isTouristHotspot: true,
            lat: 6.9497,
            lng: 80.7891,
          },
          { name: 'Hatton', isTouristHotspot: true, lat: 6.8917, lng: 80.5958 },
          { name: 'Nanu Oya', lat: 6.9364, lng: 80.7555 },
          { name: 'Ragala', lat: 7.0114, lng: 80.8182 },
          { name: 'Kotmale', lat: 7.0556, lng: 80.6178 },
        ],
      },
    ],
  },
  {
    name: 'Southern Province',
    districts: [
      {
        name: 'Galle',
        subAreas: [
          {
            name: 'Galle Fort',
            isTouristHotspot: true,
            lat: 6.0269,
            lng: 80.217,
          },
          {
            name: 'Unawatuna',
            isTouristHotspot: true,
            lat: 6.0174,
            lng: 80.2493,
          },
          {
            name: 'Hikkaduwa',
            isTouristHotspot: true,
            lat: 6.1395,
            lng: 80.1006,
          },
          {
            name: 'Ahangama',
            isTouristHotspot: true,
            lat: 5.9731,
            lng: 80.3617,
          },
          {
            name: 'Koggala',
            isTouristHotspot: true,
            lat: 5.9867,
            lng: 80.3028,
          },
          { name: 'Balapitiya', lat: 6.2711, lng: 80.1501 },
          { name: 'Ambalangoda', lat: 6.2369, lng: 80.0536 },
          { name: 'Habaraduwa', lat: 5.9991, lng: 80.2999 },
        ],
      },
      {
        name: 'Matara',
        subAreas: [
          { name: 'Matara', lat: 5.9549, lng: 80.555 },
          { name: 'Mirissa', isTouristHotspot: true, lat: 5.947, lng: 80.4548 },
          {
            name: 'Weligama',
            isTouristHotspot: true,
            lat: 5.9734,
            lng: 80.4297,
          },
          { name: 'Dondra', isTouristHotspot: true, lat: 5.9224, lng: 80.5897 },
          {
            name: 'Dikwella',
            isTouristHotspot: true,
            lat: 5.9666,
            lng: 80.6907,
          },
          {
            name: 'Tangalle',
            isTouristHotspot: true,
            lat: 6.0214,
            lng: 80.7967,
          },
        ],
      },
      {
        name: 'Hambantota',
        subAreas: [
          { name: 'Hambantota', lat: 6.124, lng: 81.1185 },
          {
            name: 'Tissamaharama',
            isTouristHotspot: true,
            lat: 6.2863,
            lng: 81.2835,
          },
          { name: 'Yala', isTouristHotspot: true, lat: 6.3714, lng: 81.5178 },
          {
            name: 'Kataragama',
            isTouristHotspot: true,
            lat: 6.4136,
            lng: 81.3317,
          },
          {
            name: 'Tangalle',
            isTouristHotspot: true,
            lat: 6.0214,
            lng: 80.7967,
          },
          {
            name: 'Bundala',
            isTouristHotspot: true,
            lat: 6.1986,
            lng: 81.2189,
          },
        ],
      },
    ],
  },
  {
    name: 'Northern Province',
    districts: [
      {
        name: 'Jaffna',
        subAreas: [
          {
            name: 'Jaffna City',
            isTouristHotspot: true,
            lat: 9.6615,
            lng: 80.0255,
          },
          { name: 'Nallur', isTouristHotspot: true, lat: 9.6786, lng: 80.023 },
          {
            name: 'Point Pedro',
            isTouristHotspot: true,
            lat: 9.8167,
            lng: 80.2333,
          },
          { name: 'Kankesanthurai', lat: 9.81, lng: 80.0383 },
          { name: 'Chavakachcheri', lat: 9.6613, lng: 80.1614 },
          {
            name: 'Delft Island',
            isTouristHotspot: true,
            lat: 9.5167,
            lng: 79.6833,
          },
        ],
      },
      {
        name: 'Kilinochchi',
        subAreas: [
          { name: 'Kilinochchi', lat: 9.3833, lng: 80.3833 },
          { name: 'Pallai', lat: 9.5833, lng: 80.2333 },
        ],
      },
      {
        name: 'Mullaitivu',
        subAreas: [
          { name: 'Mullaitivu', lat: 9.2667, lng: 80.8167 },
          {
            name: 'Nandikadal',
            isTouristHotspot: true,
            lat: 9.25,
            lng: 80.8333,
          },
        ],
      },
      {
        name: 'Mannar',
        subAreas: [
          { name: 'Mannar', lat: 8.9826, lng: 79.9059 },
          {
            name: 'Talaimannar',
            isTouristHotspot: true,
            lat: 9.1,
            lng: 79.7167,
          },
          {
            name: "Adam's Bridge",
            isTouristHotspot: true,
            lat: 9.0883,
            lng: 79.515,
          },
        ],
      },
      {
        name: 'Vavuniya',
        subAreas: [{ name: 'Vavuniya', lat: 8.7514, lng: 80.4971 }],
      },
    ],
  },
  {
    name: 'Eastern Province',
    districts: [
      {
        name: 'Trincomalee',
        subAreas: [
          {
            name: 'Trincomalee',
            isTouristHotspot: true,
            lat: 8.5874,
            lng: 81.2152,
          },
          {
            name: 'Nilaveli',
            isTouristHotspot: true,
            lat: 8.7042,
            lng: 81.1886,
          },
          {
            name: 'Uppuveli',
            isTouristHotspot: true,
            lat: 8.6167,
            lng: 81.2167,
          },
          { name: 'Kinniya', lat: 8.5167, lng: 81.1667 },
          {
            name: 'Pigeon Island',
            isTouristHotspot: true,
            lat: 8.7267,
            lng: 81.2003,
          },
        ],
      },
      {
        name: 'Batticaloa',
        subAreas: [
          { name: 'Batticaloa', lat: 7.7333, lng: 81.7 },
          {
            name: 'Kalkudah',
            isTouristHotspot: true,
            lat: 7.8833,
            lng: 81.5667,
          },
          { name: 'Pasikuda', isTouristHotspot: true, lat: 7.9167, lng: 81.55 },
        ],
      },
      {
        name: 'Ampara',
        subAreas: [
          { name: 'Ampara', lat: 7.3, lng: 81.6667 },
          {
            name: 'Arugam Bay',
            isTouristHotspot: true,
            lat: 6.8428,
            lng: 81.8356,
          },
          {
            name: 'Pottuvil',
            isTouristHotspot: true,
            lat: 6.8718,
            lng: 81.8311,
          },
          {
            name: 'Lahugala',
            isTouristHotspot: true,
            lat: 6.8833,
            lng: 81.7333,
          },
        ],
      },
    ],
  },
  {
    name: 'North Western Province',
    districts: [
      {
        name: 'Kurunegala',
        subAreas: [
          { name: 'Kurunegala', lat: 7.4863, lng: 80.3647 },
          { name: 'Pannala', lat: 7.2833, lng: 80.15 },
          { name: 'Narammala', lat: 7.4167, lng: 80.2333 },
          { name: 'Maho', lat: 7.8167, lng: 80.2667 },
        ],
      },
      {
        name: 'Puttalam',
        subAreas: [
          { name: 'Puttalam', lat: 8.0333, lng: 79.8333 },
          { name: 'Chilaw', lat: 7.5758, lng: 79.7953 },
          {
            name: 'Kalpitiya',
            isTouristHotspot: true,
            lat: 8.2333,
            lng: 79.7667,
          },
          { name: 'Wilpattu', isTouristHotspot: true, lat: 8.45, lng: 80.0167 },
        ],
      },
    ],
  },
  {
    name: 'North Central Province',
    districts: [
      {
        name: 'Anuradhapura',
        subAreas: [
          {
            name: 'Anuradhapura',
            isTouristHotspot: true,
            lat: 8.3114,
            lng: 80.4037,
          },
          {
            name: 'Mihintale',
            isTouristHotspot: true,
            lat: 8.3505,
            lng: 80.511,
          },
          { name: 'Medawachchiya', lat: 8.5353, lng: 80.5036 },
          { name: 'Kekirawa', lat: 7.8333, lng: 80.6 },
          { name: 'Habarana', isTouristHotspot: true, lat: 7.9833, lng: 80.75 },
        ],
      },
      {
        name: 'Polonnaruwa',
        subAreas: [
          {
            name: 'Polonnaruwa',
            isTouristHotspot: true,
            lat: 7.9403,
            lng: 81.0188,
          },
          {
            name: 'Minneriya',
            isTouristHotspot: true,
            lat: 7.9833,
            lng: 80.8833,
          },
          { name: 'Medirigiriya', lat: 8.15, lng: 80.9833 },
        ],
      },
    ],
  },
  {
    name: 'Uva Province',
    districts: [
      {
        name: 'Badulla',
        subAreas: [
          { name: 'Badulla', lat: 6.9934, lng: 81.055 },
          { name: 'Ella', isTouristHotspot: true, lat: 6.8757, lng: 81.0469 },
          {
            name: 'Bandarawela',
            isTouristHotspot: true,
            lat: 6.8333,
            lng: 80.9833,
          },
          { name: 'Haputale', isTouristHotspot: true, lat: 6.7667, lng: 80.95 },
          { name: 'Hali-Ela', lat: 6.95, lng: 81.0333 },
          { name: 'Passara', lat: 6.9333, lng: 81.1833 },
        ],
      },
      {
        name: 'Monaragala',
        subAreas: [
          { name: 'Monaragala', lat: 6.8714, lng: 81.3486 },
          { name: 'Wellawaya', lat: 6.7333, lng: 81.1 },
          { name: 'Buttala', lat: 6.75, lng: 81.2333 },
        ],
      },
    ],
  },
  {
    name: 'Sabaragamuwa Province',
    districts: [
      {
        name: 'Ratnapura',
        subAreas: [
          { name: 'Ratnapura', lat: 6.693, lng: 80.4025 },
          { name: 'Sinharaja', isTouristHotspot: true, lat: 6.4167, lng: 80.5 },
          {
            name: "Adam's Peak (Sri Pada)",
            isTouristHotspot: true,
            lat: 6.8094,
            lng: 80.4994,
          },
          { name: 'Balangoda', lat: 6.65, lng: 80.7 },
          { name: 'Embilipitiya', lat: 6.3333, lng: 80.85 },
        ],
      },
      {
        name: 'Kegalle',
        subAreas: [
          { name: 'Kegalle', lat: 7.2524, lng: 80.3459 },
          { name: 'Pinnawala', isTouristHotspot: true, lat: 7.3, lng: 80.3833 },
          { name: 'Mawanella', lat: 7.25, lng: 80.45 },
          { name: 'Rambukkana', lat: 7.3245, lng: 80.3929 },
        ],
      },
    ],
  },
];

// ─── Helper functions ──────────────────────────────────────

export const getProvinces = (): string[] => {
  return SRI_LANKA_LOCATIONS.map((p) => p.name);
};

export const getDistricts = (provinceName: string): string[] => {
  const province = SRI_LANKA_LOCATIONS.find((p) => p.name === provinceName);
  return province ? province.districts.map((d) => d.name) : [];
};

export const getSubAreas = (
  provinceName: string,
  districtName: string,
): SubArea[] => {
  const province = SRI_LANKA_LOCATIONS.find((p) => p.name === provinceName);
  if (!province) return [];
  const district = province.districts.find((d) => d.name === districtName);
  return district ? district.subAreas : [];
};

export const getSubAreaCoords = (
  provinceName: string,
  districtName: string,
  subAreaName: string,
): { lat: number; lng: number } | null => {
  const subAreas = getSubAreas(provinceName, districtName);
  const subArea = subAreas.find((s) => s.name === subAreaName);
  if (subArea?.lat && subArea?.lng)
    return { lat: subArea.lat, lng: subArea.lng };
  return null;
};

export const getTouristHotspots = (): SubArea[] => {
  const hotspots: SubArea[] = [];
  SRI_LANKA_LOCATIONS.forEach((p) =>
    p.districts.forEach((d) =>
      d.subAreas.forEach((s) => {
        if (s.isTouristHotspot) hotspots.push(s);
      }),
    ),
  );
  return hotspots;
};

export const formatLocation = (
  province: string,
  district: string,
  subArea: string,
): string => {
  return `${subArea}, ${district}`;
};

export const formatFullLocation = (
  province: string,
  district: string,
  subArea: string,
): string => {
  return `${subArea}, ${district}, ${province}`;
};
