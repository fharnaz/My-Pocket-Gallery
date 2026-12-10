import { Image } from 'expo-image';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  getFavorites,
  removeFavorite,
} from '../db/favorites';

export default function SavedScreen() {
  const router = useRouter();
  const [artworks, setArtworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    try {
      const results = await getFavorites();
      setArtworks(results);
    } catch {
      Alert.alert('Error', 'Could not load saved artworks.');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      loadFavorites();
    }, [])
  );

  async function handleRemove(id: number) {
    Alert.alert(
      'Remove artwork?',
      'Are you sure you want to remove this artwork from your favourites?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeFavorite(id);
              await loadFavorites();
            } catch {
              Alert.alert('Error', 'Could not remove artwork.');
            }
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={artworks}
        keyExtractor={(item) => String(item.artworkId)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <Text style={styles.heading}>Saved Artworks</Text>
            <Text style={styles.subtitle}>
              Your favourite artworks in one place.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.artCard}>
            {item.imageUrl ? (
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.artImage}
                contentFit="contain"
                accessibilityLabel={`Artwork: ${item.title}`}
              />
            ) : (
              <View style={styles.placeholder}>
                <Text>Image unavailable</Text>
              </View>
            )}

            <Text style={styles.artTitle}>{item.title}</Text>
            <Text style={styles.artist}>
              {item.artist || 'Unknown artist'}
            </Text>

            <Pressable
              style={styles.removeButton}
              onPress={() => handleRemove(item.artworkId)}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${item.title} from favourites`}
            >
              <Text style={styles.removeText}>♥ Remove</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#242424" />
              <Text style={styles.empty}>
                Loading saved artworks...
              </Text>
            </View>
          ) : (
            <Text style={styles.empty}>
              No saved artworks yet. Go to Home and save an artwork!
            </Text>
          )
        }
      />

      <View style={styles.bottomBar}>
        <Pressable onPress={() => router.replace('/')}>
          <Text style={styles.tab}>Home</Text>
        </Pressable>

        <Text style={styles.activeTab}>Saved</Text>

        <Text style={styles.tab}>Settings</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F3EA',
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  content: {
    padding: 24,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#242424',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
    marginBottom: 25,
  },
  artCard: {
    backgroundColor: '#E5DDD0',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  artImage: {
    width: '100%',
    height: 185,
    backgroundColor: '#C5B59D',
    borderRadius: 6,
  },
  placeholder: {
    height: 185,
    backgroundColor: '#C5B59D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  artTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#242424',
    marginTop: 20,
  },
  artist: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
  removeButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginTop: 10,
  },
  removeText: {
    color: '#242424',
    fontSize: 13,
    fontWeight: 'bold',
  },
  empty: {
    color: '#555',
    fontSize: 16,
    marginTop: 30,
    textAlign: 'center',
  },
  bottomBar: {
    height: 70,
    backgroundColor: '#F7F3EA',
    borderTopWidth: 1,
    borderTopColor: '#CCCCCC',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  activeTab: {
    color: '#242424',
    fontSize: 15,
    fontWeight: 'bold',
  },
  tab: {
    color: '#555',
    fontSize: 15,
  },
});
