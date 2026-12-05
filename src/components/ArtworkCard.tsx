
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Artwork } from '../api/cleveland';

type Props = {
  artwork: Artwork;
  onPress: () => void;
};

export default function ArtworkCard({ artwork, onPress }: Props) {
  const artist =
    artwork.creators?.find((creator) => creator.role === 'artist')
      ?.description ?? 'Unknown artist';

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${artwork.title}, by ${artist}`}
    >
      {artwork.images?.web?.url ? (
        <Image
          source={{ uri: artwork.images.web.url }}
          style={styles.image}
          contentFit="cover"
          accessibilityLabel={`Artwork: ${artwork.title}`}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text>Image unavailable</Text>
        </View>
      )}

      <Text style={styles.title}>{artwork.title}</Text>
      <Text style={styles.artist}>{artist}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 18,
  },
  image: {
    width: '100%',
    height: 170,
    borderRadius: 10,
    backgroundColor: '#eeeeee',
  },
  placeholder: {
    height: 170,
    backgroundColor: '#eeeeee',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 8,
  },
  artist: {
    fontSize: 14,
    marginTop: 4,
  },
});
