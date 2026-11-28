import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CreatureArt } from '@/components/CreatureArt';
import { ActionButton, LoadingState, MetricBar, SectionHeading } from '@/components/GameUI';
import { getNextEvolution, usePet } from '@/context/PetContext';
import { useColors } from '@/hooks/useColors';

export default function CareScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { pet, ready, saveError, feed, train, rest } = usePet();
  const [notice, setNotice] = useState<string | null>(null);
  const topInset = Platform.OS === 'web' ? Math.max(67, insets.top) : insets.top;
  const bottomInset = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 12);
  const nextEvolution = getNextEvolution(pet.xp);
  const progress = nextEvolution
    ? Math.min(100, (pet.xp / nextEvolution) * 100)
    : 100;
  const formName = ['Newborn', 'Sparkling', 'Ascended'][pet.stage] ?? 'Newborn';

  if (!ready) return <LoadingState />;

  function handleAction(action: () => string) {
    const message = action();
    setNotice(message);
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.surfaceRaised, colors.background, colors.background]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: topInset + 13, paddingBottom: bottomInset + 106 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topLine}>
          <View style={styles.brand}>
            <View style={[styles.brandMark, { backgroundColor: colors.primary }]}>
              <Feather name="radio" size={15} color={colors.primaryForeground} />
            </View>
            <Text style={[styles.brandName, { color: colors.foreground }]}>POCKET / CREATURES</Text>
          </View>
          <View style={[styles.signal, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.signalDot, { backgroundColor: colors.success }]} />
            <Text style={[styles.signalText, { color: colors.mutedForeground }]}>LINKED</Text>
          </View>
        </View>

        <View style={styles.greeting}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>YOUR DIGITAL COMPANION</Text>
            <Text style={[styles.heading, { color: colors.foreground }]}>Good to see you.</Text>
          </View>
          <View style={[styles.bitsPill, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="hexagon" size={14} color={colors.warning} />
            <Text style={[styles.bitsText, { color: colors.foreground }]}>{pet.bits}</Text>
          </View>
        </View>

        {saveError ? (
          <View style={[styles.saveNotice, { backgroundColor: `${colors.warning}18`, borderColor: `${colors.warning}55` }]}>
            <Feather name="alert-circle" size={15} color={colors.warning} />
            <Text style={[styles.saveNoticeText, { color: colors.warning }]}>{saveError}</Text>
          </View>
        ) : null}

        <View style={[styles.petCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.petCardTop}>
            <View style={[styles.stageBadge, { backgroundColor: `${colors.primary}1a` }]}>
              <Text style={[styles.stageBadgeText, { color: colors.primary }]}>STAGE 0{pet.stage + 1} · {formName.toUpperCase()}</Text>
            </View>
            <Feather name="more-horizontal" size={21} color={colors.mutedForeground} />
          </View>
          <View style={styles.creatureWrap}>
            <View style={[styles.orbit, { borderColor: `${colors.glow}38` }]} />
            <CreatureArt stage={pet.stage} size={215} colors={colors} />
          </View>
          <View style={styles.petNameRow}>
            <View>
              <Text style={[styles.petName, { color: colors.foreground }]}>{pet.name}</Text>
              <Text style={[styles.petSpecies, { color: colors.mutedForeground }]}>
                {pet.stage === 0 ? 'A curious little signal' : pet.stage === 1 ? 'A bright data sprout' : 'A guardian of the signal'}
              </Text>
            </View>
            <View style={[styles.bondChip, { backgroundColor: colors.surfaceRaised }]}>
              <Feather name="heart" size={13} color={colors.accent} />
              <Text style={[styles.bondValue, { color: colors.foreground }]}>{pet.bond}</Text>
            </View>
          </View>

          <View style={styles.meters}>
            <MetricBar label="FULLNESS" value={pet.hunger} icon="coffee" tint={colors.warning} />
            <MetricBar label="ENERGY" value={pet.energy} icon="zap" tint={colors.glow} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeading title="Care for Nim" trailing="TODAY" />
          <View style={styles.actions}>
            <ActionButton
              label="Feed"
              detail="Meal · 5 Bits"
              icon="coffee"
              tint={colors.warning}
              onPress={() => handleAction(feed)}
              disabled={pet.bits < 5 || pet.hunger >= 98}
            />
            <ActionButton
              label="Train"
              detail="Power +4 · XP +14"
              icon="activity"
              tint={colors.glow}
              onPress={() => handleAction(train)}
              disabled={pet.energy < 18}
            />
            <ActionButton
              label="Rest"
              detail="Restore energy"
              icon="moon"
              tint={colors.creatureAlt}
              onPress={() => handleAction(rest)}
              disabled={pet.energy >= 98}
            />
          </View>
          {notice ? (
            <View style={[styles.actionNotice, { borderColor: colors.border, backgroundColor: colors.surfaceRaised }]}>
              <Feather name="message-circle" size={15} color={colors.primary} />
              <Text style={[styles.actionNoticeText, { color: colors.foreground }]}>{notice}</Text>
              <Pressable onPress={() => setNotice(null)} accessibilityLabel="Dismiss message">
                <Feather name="x" size={16} color={colors.mutedForeground} />
              </Pressable>
            </View>
          ) : null}
        </View>

        <View style={[styles.evolutionCard, { backgroundColor: colors.surfaceRaised, borderColor: colors.border }]}>
          <View style={styles.evolutionTop}>
            <View>
              <Text style={[styles.evolutionEyebrow, { color: colors.mutedForeground }]}>NEXT FORM</Text>
              <Text style={[styles.evolutionName, { color: colors.foreground }]}>
                {pet.stage === 0 ? 'Voltling' : pet.stage === 1 ? 'Riftwing' : 'All forms discovered'}
              </Text>
            </View>
            <View style={[styles.evolutionIcon, { backgroundColor: `${colors.creatureAlt}22` }]}>
              <Feather name="chevrons-up" size={18} color={colors.creatureAlt} />
            </View>
          </View>
          <View style={[styles.evolutionTrack, { backgroundColor: colors.muted }]}>
            <View style={[styles.evolutionFill, { width: `${progress}%`, backgroundColor: colors.primary }]} />
          </View>
          <Text style={[styles.evolutionHint, { color: colors.mutedForeground }]}>
            {nextEvolution ? `${Math.max(0, nextEvolution - pet.xp)} XP until evolution` : 'Your field guide is complete'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 22 },
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandMark: { width: 28, height: 28, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  brandName: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1 },
  signal: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 7 },
  signalDot: { width: 6, height: 6, borderRadius: 4 },
  signalText: { fontSize: 9, fontWeight: '700', letterSpacing: 1.2 },
  greeting: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 2 },
  eyebrow: { fontSize: 10, fontWeight: '700', letterSpacing: 1.7, marginBottom: 7 },
  heading: { fontSize: 25, fontWeight: '700', letterSpacing: -0.5 },
  bitsPill: { flexDirection: 'row', alignItems: 'center', gap: 7, borderWidth: 1, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 9, marginBottom: 1 },
  bitsText: { fontSize: 13, fontWeight: '700' },
  saveNotice: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, borderWidth: 1, padding: 12, borderRadius: 13 },
  saveNoticeText: { flex: 1, fontSize: 12, lineHeight: 17 },
  petCard: { borderWidth: 1, borderRadius: 25, padding: 17, overflow: 'hidden' },
  petCardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stageBadge: { borderRadius: 8, paddingHorizontal: 9, paddingVertical: 6 },
  stageBadgeText: { fontSize: 9, fontWeight: '800', letterSpacing: 1.1 },
  creatureWrap: { height: 206, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  orbit: { position: 'absolute', width: 190, height: 190, borderRadius: 100, borderWidth: 1, borderStyle: 'dashed' },
  petNameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 5, marginBottom: 20 },
  petName: { fontSize: 22, fontWeight: '800', letterSpacing: -0.3 },
  petSpecies: { fontSize: 12, marginTop: 3 },
  bondChip: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 11, paddingVertical: 8, borderRadius: 12 },
  bondValue: { fontSize: 12, fontWeight: '700' },
  meters: { gap: 15, paddingTop: 14, borderTopWidth: 1, borderTopColor: '#ffffff12' },
  section: { gap: 1 },
  actions: { gap: 9 },
  actionNotice: { borderWidth: 1, borderRadius: 13, padding: 11, flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 10 },
  actionNoticeText: { fontSize: 12, lineHeight: 17, flex: 1 },
  evolutionCard: { borderWidth: 1, borderRadius: 20, padding: 16, gap: 12 },
  evolutionTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  evolutionEyebrow: { fontSize: 9, fontWeight: '800', letterSpacing: 1.4, marginBottom: 5 },
  evolutionName: { fontSize: 16, fontWeight: '700' },
  evolutionIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  evolutionTrack: { height: 6, borderRadius: 6, overflow: 'hidden' },
  evolutionFill: { height: '100%', borderRadius: 6 },
  evolutionHint: { fontSize: 11 },
});
