
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { searchArtworks, type Artwork } from '../api/cleveland';
import { saveFavorite } from '../db/favorites';

// ------------------------------------
// CONSTANTS
// ------------------------------------

const PAGE_SIZE = 12;

// ------------------------------------
// HOME SCREEN
// ------------------------------------

export default function Index() {
  const router = useRouter();

  // State
  const [searchText, setSearchText] = useState('');
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  // ------------------------------------
  // LOAD ARTWORKS
  // ------------------------------------

  async function loadArtworks(
    query = 'monet',
    newSearch = true
  ) {
    if (newSearch) {
      setLoading(true);
      setError('');
    } else {
      setLoadingMore(true);
    }

    const nextSkip = newSearch ? 0 : skip + PAGE_SIZE;

    try {
      const results = await searchArtworks(
        query,
        nextSkip,
        PAGE_SIZE
      );

      setArtworks((previous) =>
        newSearch ? results : [...previous, ...results]
      );

      setSkip(nextSkip);
      setHasMore(results.length === PAGE_SIZE);
    } catch {
      setError('Could not load artworks. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  // Load artworks when the screen opens
  useEffect(() => {
    loadArtworks('monet');
  }, []);

  // ------------------------------------
  // SEARCH
  // ------------------------------------

  function handleSearch() {
    loadArtworks(searchText.trim() || 'monet', true);
  }

  // ------------------------------------
  // SAVE FAVOURITE
  // ------------------------------------

  async function handleSave(artwork: Artwork) {
    const artist =
      artwork.creators?.find(
        (creator) => creator.role === 'artist'
      )?.description ?? 'Unknown artist';

    try {
      await saveFavorite({
        id: artwork.id,
        title: artwork.title,
        artist,
        imageUrl: artwork.images?.web?.url ?? '',
      });

      if (Platform.OS === 'web') {
        window.alert('Artwork added to favourites!');
      } else {
        Alert.alert('Saved!', 'Artwork added to favourites.');
      }
    } catch (error) {
      console.error('Save favourite error:', error);

      if (Platform.OS === 'web') {
        window.alert(
          'Could not save artwork. Check the console for errors.'
        );
      } else {
        Alert.alert('Error', 'Could not save artwork.');
      }
    }
  }

  // ------------------------------------
  // ARTWORK CARD
  // ------------------------------------

  function renderArtwork({ item }: { item: Artwork }) {
    const artist =
      item.creators?.find(
        (creator) => creator.role === 'artist'
      )?.description ?? 'Unknown artist';

    return (
      <View style={styles.artCard}>
        {item.images?.web?.url ? (
          <Image
            source={{ uri: item.images.web.url }}
            style={styles.artImage}
            contentFit="contain"
            accessibilityLabel={`Artwork: ${item.title}`}
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text>Artwork image unavailable</Text>
          </View>
        )}

        <Text style={styles.artTitle}>
          {item.title}
        </Text>

        <Text style={styles.artist}>
          {artist}
        </Text>

        <Pressable
          style={styles.saveButton}
          onPress={() => handleSave(item)}
          accessibilityRole="button"
          accessibilityLabel={`Save ${item.title} to favourites`}
        >
          <Text style={styles.saveButtonText}>
            ♡ Save
          </Text>
        </Pressable>
      </View>
    );
  }

  // ------------------------------------
  // SCREEN LAYOUT
  // ------------------------------------

  return (
    <View style={styles.container}>
      <FlatList
        data={artworks}
        numColumns={2}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderArtwork}
        contentContainerStyle={styles.content}

        // Header
        ListHeaderComponent={
          <View>
            <Text style={styles.heading}>
              Pocket Gallery
            </Text>

            <Text style={styles.subtitle}>
              Discover artworks from the Cleveland Museum of Art
            </Text>

            <TextInput
              style={styles.search}
              placeholder="Search artworks or artists..."
              placeholderTextColor="#777"
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
              accessibilityLabel="Search artworks or artists"
            />

            <Pressable
              style={styles.searchButton}
              onPress={handleSearch}
              accessibilityRole="button"
            >
              <Text style={styles.searchButtonText}>
                Search
              </Text>
            </Pressable>

            <Text style={styles.sectionTitle}>
              Explore artworks
            </Text>

            {loading && (
              <ActivityIndicator
                size="large"
                color="#242424"
                style={styles.loader}
              />
            )}

            {!loading && error ? (
              <Text style={styles.error}>
                {error}
              </Text>
            ) : null}
          </View>
        }

        // Empty state
        ListEmptyComponent={
          !loading && !error ? (
            <Text style={styles.message}>
              No artworks found.
            </Text>
          ) : undefined
        }

        // Load more
        ListFooterComponent={
          artworks.length > 0 ? (
            <View>
              {loadingMore && (
                <ActivityIndicator
                  size="large"
                  color="#242424"
                  style={styles.loader}
                />
              )}

              {hasMore && !loading && (
                <Pressable
                  style={styles.loadMoreButton}
                  onPress={() =>
                    loadArtworks(
                      searchText.trim() || 'monet',
                      false
                    )
                  }
                >
                  <Text style={styles.loadMoreText}>
                    Load More
                  </Text>
                </Pressable>
              )}
            </View>
          ) : undefined
        }
      />

      {/* Bottom navigation */}
      <View style={styles.bottomBar}>
        <Text style={styles.activeTab}>
          Home
        </Text>

        <Pressable
          onPress={() => router.push('/saved')}
          accessibilityRole="button"
          accessibilityLabel="Open saved artworks"
        >
          <Text style={styles.tab}>
            Saved
          </Text>
        </Pressable>

        <Text style={styles.tab}>
          Settings
        </Text>
      </View>
    </View>
  );
}

// ------------------------------------
// STYLES
// ------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F3EA',
  },

  content: {
    padding: 24,
    paddingBottom: 40,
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

  search: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 12,
    paddingHorizontal: 18,
    fontSize: 15,
  },

  searchButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#242424',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 8,
  },

  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#242424',
    marginTop: 28,
    marginBottom: 15,
  },

  artCard: {
    flex: 1,
    margin: 6,
    backgroundColor: '#E5DDD0',
    borderRadius: 12,
    padding: 10,
  },

  row: {
    justifyContent: 'space-between',
  },

  artImage: {
    width: '100%',
    height: 185,
    backgroundColor: '#C5B59D',
    borderRadius: 6,
  },

  imagePlaceholder: {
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

  saveButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginTop: 10,
  },

  saveButtonText: {
    color: '#242424',
    fontSize: 13,
    fontWeight: 'bold',
  },

  loadMoreButton: {
    backgroundColor: '#242424',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 5,
  },

  loadMoreText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  loader: {
    marginVertical: 20,
  },

  error: {
    color: '#B00020',
    fontSize: 16,
    marginBottom: 15,
  },

  message: {
    fontSize: 16,
    color: '#555',
  },

  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#DDD',
  },

  activeTab: {
    color: '#242424',
    fontSize: 16,
    fontWeight: 'bold',
  },

  tab: {
    color: '#777',
    fontSize: 16,
  },
});
