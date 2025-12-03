export interface TomTomPoi {
  name: string;
  phone?: string;
  url?: string;
  categories: string[];
  classifications?: {
    code: string;
    names: {
      nameLocale: string;
      name: string;
    }[];
  }[];
}

export interface TomTomAddress {
  streetNumber?: string;
  streetName?: string;
  municipality?: string;
  countrySubdivision?: string;
  postalCode?: string;
  countryCode?: string;
  country?: string;
  freeformAddress: string;
}

export interface TomTomResult {
  id: string;
  dist: number;
  score: number;
  poi: TomTomPoi;
  address: TomTomAddress;
  position: {
    lat: number;
    lon: number;
  };
  viewport?: {
    topLeftPoint: {
      lat: number;
      lon: number;
    };
    btmRightPoint: {
      lat: number;
      lon: number;
    };
  };
}

export interface TomTomResponse {
  summary: {
    query: string;
    queryType: string;
    queryTime: number;
    numResults: number;
    offset: number;
    totalResults: number;
    fuzzyLevel: number;
  };
  results: TomTomResult[];
}
