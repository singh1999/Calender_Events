const API_BASE_URL = 'http://localhost:5000/events';

export const getEvents = async (
  take: number = 5,
  language: string = 'all',
  campus?: string,
  audience?: string
) => {
  const params = new URLSearchParams({ take: take.toString(), language });

  if (campus) {
    params.append('campus', campus);
  }
  if (audience) {
    params.append('audience', audience);
  }

  const url = `${API_BASE_URL}?${params.toString()}`;
  console.log('Fetching events from:', url);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`failed to fetch: ${response.status}`);
  }
  return response.json();
};
