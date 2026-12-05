const BASE_URL = 'https://openaccess-api.clevelandart.org/api';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);

    const query = url.searchParams.get('q') ?? 'monet';
    const skip = url.searchParams.get('skip') ?? '0';
    const limit = url.searchParams.get('limit') ?? '12';

    const params = new URLSearchParams({
      q: query,
      has_image: '1',
      skip,
      limit,
    });

    const response = await fetch(
      `${BASE_URL}/artworks/?${params.toString()}`
    );

    if (!response.ok) {
      return Response.json(
        { error: 'Could not load artworks.' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return Response.json(data);
  } catch {
    return Response.json(
      { error: 'Artwork service is unavailable.' },
      { status: 500 }
    );
  }
}