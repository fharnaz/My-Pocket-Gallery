
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const favorites = sqliteTable('favorites', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  artworkId: integer('artwork_id').notNull().unique(),
  title: text('title').notNull(),
  artist: text('artist'),
  imageUrl: text('image_url'),
});

