import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, font } from '../constants/theme';

type IGCardProps = {
  username: string;
  displayName: string;
  bio?: string;
  followers?: string;
  following?: string;
  posts?: string;
  avatarText?: string;
  avatarUri?: string;
};

export default function IGCard({
  username,
  displayName,
  bio,
  followers = '—',
  following = '—',
  posts = '—',
  avatarText,
  avatarUri,
}: IGCardProps) {
  return (
    <View style={styles.card}>
      <LinearGradient
        colors={[colors.accentGlow, 'transparent']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={styles.header}>
        <View style={styles.avatar}>
          {avatarUri ? (
            <Image
              source={{ uri: avatarUri }}
              style={styles.avatarImage}
              contentFit="cover"
              transition={300}
            />
          ) : (
            <Text style={styles.avatarText}>
              {avatarText ?? displayName.slice(0, 2).toUpperCase()}
            </Text>
          )}
        </View>
        <View style={styles.stats}>
          <Stat label="posts" value={posts} />
          <Stat label="seguidores" value={followers} />
          <Stat label="siguiendo" value={following} />
        </View>
      </View>
      <Text style={styles.name}>{displayName}</Text>
      {bio ? <Text style={styles.bio}>{bio}</Text> : null}
      <Text style={styles.username}>@{username}</Text>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.accentDark,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  avatarText: {
    color: colors.accent,
    fontSize: font.size.lg,
    fontFamily: font.mono,
    fontWeight: font.weight.bold,
  },
  stats: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    color: colors.text,
    fontSize: font.size.md,
    fontWeight: font.weight.bold,
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: font.size.xs,
    marginTop: 2,
  },
  name: {
    color: colors.text,
    fontSize: font.size.base,
    fontWeight: font.weight.semibold,
    marginBottom: 2,
  },
  bio: {
    color: colors.textDim,
    fontSize: font.size.sm,
    lineHeight: 20,
    marginBottom: spacing.xs,
  },
  username: {
    color: colors.accent,
    fontSize: font.size.sm,
    fontFamily: font.mono,
    marginTop: spacing.xs,
  },
});
