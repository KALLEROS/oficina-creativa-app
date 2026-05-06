import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { colors } from '../constants/theme';

const SCREEN_W = Dimensions.get('window').width;
const COLS = 3;
const GAP = 2;
const CELL = (SCREEN_W - GAP * (COLS - 1)) / COLS;

export type GalleryItem = {
  key: string;
  uri?: string;
  alt?: string;
};

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <View key={item.key} style={styles.cell}>
          {item.uri ? (
            <Image
              source={{ uri: item.uri }}
              style={styles.image}
              contentFit="cover"
              transition={300}
              accessibilityLabel={item.alt ?? 'Foto'}
            />
          ) : (
            <View style={[styles.image, styles.placeholder]} />
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
    marginBottom: 0,
  },
  cell: {
    width: CELL,
    height: CELL,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
