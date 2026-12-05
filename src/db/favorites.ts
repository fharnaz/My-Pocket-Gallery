
import { eq } from 'drizzle-orm';
import { favorites, getDatabase } from './index';

export async function saveFavorite(artwork: {
  id: number;
  title: string;
  artist: string;
  imageUrl: string;
}) {
  const db = await getDatabase();

  await db.insert(favorites).values({
    artworkId: artwork.id,
    title: artwork.title,
    artist: artwork.artist,
    imageUrl: artwork.imageUrl,
  }).onConflictDoNothing();
}

export async function removeFavorite(artworkId: number) {
  const db = await getDatabase();

  await db.delete(favorites)
    .where(eq(favorites.artworkId, artworkId));
}

export async function getFavorites() {
  const db = await getDatabase();

  return db.select().from(favorites);
}
