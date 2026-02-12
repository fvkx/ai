export const GOOGLE_MAPS_API_KEY =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

if (!GOOGLE_MAPS_API_KEY) {
  console.warn(
    'Warning: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not set. Maps will not work. Please add it to your .env.local file.'
  );
}
