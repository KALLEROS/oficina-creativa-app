import React from 'react';
import {
  View, Text, ScrollView, StyleSheet, Dimensions, Pressable,
} from 'react-native';
import Animated, {
  FadeIn, FadeInDown,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, font, radius } from '../constants/theme';

const W = Dimensions.get('window').width;

const SERVICES = [
  { icon: '🌐', title: 'Páginas web', desc: 'Sitios estáticos y dinámicos. Diseño a medida, sin templates genéricos.' },
  { icon: '📱', title: 'Apps móviles', desc: 'iOS + Android desde una sola base. Estética nativa, rendimiento alto.' },
  { icon: '⚡', title: 'Auditorías', desc: 'SEO, rendimiento, conversión. Reporte priorizado con quick wins.' },
  { icon: '🤖', title: 'Automatización', desc: 'n8n + IA. Procesos repetitivos resueltos sin intervención humana.' },
];

const PROCESS = [
  { n: '01', title: 'Conversamos', desc: 'Entendemos tu negocio antes de proponer nada.' },
  { n: '02', title: 'Proponemos', desc: 'Solución concreta con alcance, plazo y costo claros.' },
  { n: '03', title: 'Construimos', desc: 'Iteración rápida con tu feedback en cada paso.' },
  { n: '04', title: 'Lanzamos', desc: 'En producción y monitoreado. Soporte post-lanzamiento incluido.' },
];

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.orbWrap} pointerEvents="none">
        <LinearGradient
          colors={[colors.accentGlow, 'transparent']}
          style={styles.orb}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>

      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <Text style={styles.logo}>
          OFICINA<Text style={styles.accent}> CREATIVA</Text>
        </Text>
        <View style={styles.nav}>
          <Text style={styles.navItem}>servicios</Text>
          <Text style={styles.navItem}>proceso</Text>
          <Text style={styles.navItem}>contacto</Text>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(700).delay(100)} style={styles.hero}>
        <Text style={styles.heroSub}>— Agencia de páginas web · Chihuahua</Text>
        <Text style={styles.h1}>
          {'Web.\n'}
          {'App.\n'}
          <Text style={styles.accent}>Resultado.</Text>
        </Text>
        <Text style={styles.heroBio}>
          Construimos productos digitales para negocios que ya están listos para crecer. Sin plantillas. Sin promesas vacías. Solo código que funciona.
        </Text>
        <Pressable
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          accessibilityLabel="Cotizar proyecto"
          accessibilityRole="button"
        >
          {({ pressed }) => (
            <Text style={[styles.ctaText, pressed && styles.ctaTextPressed]}>
              cotizar proyecto →
            </Text>
          )}
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(600).delay(300)} style={styles.section}>
        <Text style={styles.sectionTitle}>servicios</Text>
        <View style={styles.grid}>
          {SERVICES.map((s) => (
            <View key={s.title} style={styles.card}>
              <Text style={styles.cardIcon}>{s.icon}</Text>
              <Text style={styles.cardTitle}>{s.title}</Text>
              <Text style={styles.cardDesc}>{s.desc}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(600).delay(400)} style={styles.section}>
        <Text style={styles.sectionTitle}>proceso</Text>
        {PROCESS.map((p) => (
          <View key={p.n} style={styles.processRow}>
            <Text style={styles.processN}>{p.n}</Text>
            <View style={styles.processBody}>
              <Text style={styles.processTitle}>{p.title}</Text>
              <Text style={styles.processDesc}>{p.desc}</Text>
            </View>
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(600).delay(500)} style={styles.quoteWrap}>
        <Text style={styles.quote}>
          "El mejor diseño es el que el cliente no nota — porque simplemente funciona."
        </Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(600).delay(600)} style={styles.section}>
        <Text style={styles.sectionTitle}>contacto</Text>
        <View style={styles.contactRow}>
          <Text style={styles.contactLabel}>email</Text>
          <Text style={styles.contactValue}>callerosservicios@gmail.com</Text>
        </View>
        <View style={styles.contactRow}>
          <Text style={styles.contactLabel}>ubicación</Text>
          <Text style={styles.contactValue}>Chihuahua, MX</Text>
        </View>
        <View style={styles.contactRow}>
          <Text style={styles.contactLabel}>tiempo de respuesta</Text>
          <Text style={styles.contactValue}>24h</Text>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 80 },
  orbWrap: { position: 'absolute', top: 0, left: 0, right: 0, height: 400, zIndex: 0 },
  orb: { flex: 1, borderRadius: 999, transform: [{ scaleX: 1.5 }], opacity: 0.6 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingTop: 60, paddingBottom: spacing.md, zIndex: 1,
  },
  logo: {
    color: colors.text, fontSize: font.size.sm, fontWeight: font.weight.bold,
    letterSpacing: 3, fontFamily: font.mono,
  },
  accent: { color: colors.accent },
  nav: { flexDirection: 'row', gap: spacing.md },
  navItem: { color: colors.textMuted, fontSize: font.size.xs, letterSpacing: 1, fontFamily: font.mono },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.xxl, paddingBottom: spacing.xxl, zIndex: 1 },
  heroSub: { color: colors.accent, fontSize: font.size.xs, letterSpacing: 2, fontFamily: font.mono, marginBottom: spacing.md },
  h1: { color: colors.text, fontSize: font.size.hero, fontWeight: font.weight.bold, lineHeight: 52, marginBottom: spacing.lg },
  heroBio: { color: colors.textDim, fontSize: font.size.sm, lineHeight: 22, marginBottom: spacing.xl, maxWidth: W * 0.85 },
  cta: {
    alignSelf: 'flex-start', borderWidth: 1, borderColor: colors.accent,
    borderRadius: radius.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm,
  },
  ctaPressed: { backgroundColor: colors.accent },
  ctaText: { color: colors.accent, fontSize: font.size.sm, fontFamily: font.mono, letterSpacing: 1 },
  ctaTextPressed: { color: colors.bg },
  section: { paddingHorizontal: spacing.lg, marginBottom: spacing.xxl },
  sectionTitle: {
    color: colors.textMuted, fontSize: font.size.xs, letterSpacing: 3,
    fontFamily: font.mono, textTransform: 'uppercase', marginBottom: spacing.lg,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  card: {
    width: (W - spacing.lg * 2 - spacing.md) / 2,
    backgroundColor: colors.surface, borderRadius: radius.lg,
    padding: spacing.md, borderWidth: 1, borderColor: colors.border,
  },
  cardIcon: { fontSize: 24, marginBottom: spacing.xs },
  cardTitle: { color: colors.text, fontSize: font.size.sm, fontWeight: font.weight.semibold, marginBottom: spacing.xs },
  cardDesc: { color: colors.textMuted, fontSize: font.size.xs, lineHeight: 16 },
  processRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg, alignItems: 'flex-start' },
  processN: { color: colors.accent, fontSize: font.size.xl, fontFamily: font.mono, fontWeight: font.weight.bold, width: 40 },
  processBody: { flex: 1 },
  processTitle: { color: colors.text, fontSize: font.size.base, fontWeight: font.weight.semibold, marginBottom: 4 },
  processDesc: { color: colors.textMuted, fontSize: font.size.sm, lineHeight: 20 },
  quoteWrap: {
    paddingHorizontal: spacing.xl, marginHorizontal: spacing.lg, marginBottom: spacing.xxl,
    borderLeftWidth: 2, borderLeftColor: colors.accent,
  },
  quote: { color: colors.textDim, fontSize: font.size.base, fontStyle: 'italic', lineHeight: 26 },
  contactRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  contactLabel: { color: colors.textMuted, fontSize: font.size.xs, fontFamily: font.mono, letterSpacing: 1 },
  contactValue: { color: colors.text, fontSize: font.size.sm },
});
