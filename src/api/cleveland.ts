import { Platform } from 'react-native';
const BASE_URL = 'https://openaccess-api.clevelandart.org/api';

export type Artwork = {
  id: number;
  accession_number: string;
  title: string;
  creation_date?: string;
  creators?: {
  description?: string;
  name?: string;
  role?: string;
}[];
  technique?: string;
  medium?: string;
  culture?: string;
  department?: string;
  creditline?: string;
  url?: string;
  images?: {
    web?: {
      url?: string;
    };
  };
};

type SearchResponse = {
  data: Artwork[];
  info?: {
    total?: number;
  };
};

export async function searchArtworks(
  query: string,
  skip = 0,
  limit = 12
): Promise<Artwork[]> {
  const params = new URLSearchParams({
    q: query.trim(),
    has_image: '1',
    limit: String(limit),
    skip: String(skip),
  });

  const apiUrl =
  Platform.OS === 'web'
    ? `/api/artworks?${params.toString()}`
    : `${BASE_URL}/artworks/?${params.toString()}`;

const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error('Unable to load artworks. Please try again.');
  }

  const result: SearchResponse = await response.json();

  return result.data ?? [];
}

export async function getArtwork(id: number): Promise<Artwork> {
  const response = await fetch(`${BASE_URL}/artworks/${id}`);

  if (!response.ok) {
    throw new Error('Unable to load artwork details.');
  }

  const result = await response.json();

  return result.data;
}
