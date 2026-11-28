import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import React from 'react';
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
import { LoadingState, PageTitle, SectionHeading } from '@/components/GameUI';
import { usePet } from '@/context/PetContext';
import { useColors } from '@/hooks/useColors';

export default function ArenaScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { pet, ready, battle, battleResult } = usePet();
  const topInset = Platform.OS === 'web' ? Math.max(67, insets.top) : insets.top;
  const bottomInset = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 12);
  const opponentNames = ['Glitchling', 'Emberbud', 'Staticub'];
  const opponent = opponentNames[pet.wins % opponentNames.length] ?? 'Glitchling';
  const isLowEnergy = pet.energy < 22;

  if (!ready) return <LoadingState />;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <LinearGradient colors={[colors.surfaceRaised, colors.background]} style={StyleSheet.absoluteFill} />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: topInset + 18, paddingBottom: bottomInset + 106 }]}
        showsVerticalScrollIndicator={false}
      >
        <PageTitle eyebrow="TEST YOUR TRAINING" title="Signal Arena" trailing={
          <View style={[styles.rank, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="award" size={15} color={colors.warning} />
            <Text style={[styles.rankText, { color: colors.foreground }]}>{pet.wins} W</Text>
          </View>
        } />

        <View style={[styles.matchCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.matchHeader}>
            <View>
              <Text style={[styles.matchEyebrow, { color: colors.primary }]}>QUICK MATCH</Text>
              <Text style={[styles.matchTitle, { color: colors.foreground }]}>A new signal awaits</Text>
            </View>
            <View style={[styles.liveBadge, { backgroundColor: `${colors.success}19` }]}>
              <View style={[styles.liveDot, { backgroundColor: colors.success }]} />
              <Text style={[styles.liveText, { color: colors.success }]}>READY</Text>
            </View>
          </View>

          <View style={styles.battleStage}>
            <View style={styles.fighter}>
              <View style={[styles.portrait, { backgroundColor: colors.surfaceRaised }]}>
                <CreatureArt stage={pet.stage} size={112} colors={colors} />
              </View>
              <Text style={[styles.fighterName, { color: colors.foreground }]}>{pet.name}</Text>
              <Text style={[styles.fighterMeta, { color: colors.mutedForeground }]}>POWER {pet.power}</Text>
            </View>
            <View style={[styles.versus, { backgroundColor: `${colors.accent}1e` }]}>
              <Text style={[styles.versusText, { color: colors.accent }]}>VS</Text>
            </View>
            <View style={styles.fighter}>
              <View style={[styles.portrait, { backgroundColor: colors.surfaceRaised }]}>
                <CreatureArt stage={Math.min(pet.stage, 1)} alternate size={112} colors={colors} />
              </View>
              <Text style={[styles.fighterName, { color: colors.foreground }]}>{opponent}</Text>
              <Text style={[styles.fighterMeta, { color: colors.mutedForeground }]}>RANK {Math.min(pet.wins + 1, 6)}</Text>
            </View>
          </View>

          <View style={styles.energyWrap}>
            <View style={styles.energyCopy}>
              <Feather name="zap" size={14} color={colors.glow} />
              <Text style={[styles.energyLabel, { color: colors.mutedForeground }]}>ENERGY</Text>
              <Text style={[styles.energyNumber, { color: colors.foreground }]}>{pet.energy}</Text>
            </View>
            <View style={[styles.energyTrack, { backgroundColor: colors.muted }]}>
              <View style={[styles.energyFill, { width: `${pet.energy}%`, backgroundColor: colors.glow }]} />
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Start arena match"
            testID="start-arena-match"
            disabled={isLowEnergy}
            onPress={battle}
            style={({ pressed }) => [
              styles.battleButton,
              {
                backgroundColor: isLowEnergy ? colors.muted : colors.primary,
                opacity: pressed ? 0.84 : 1,
              },
            ]}
          >
            <Feather name={isLowEnergy ? 'moon' : 'crosshair'} size={18} color={isLowEnergy ? colors.mutedForeground : colors.primaryForeground} />
            <Text style={[styles.battleButtonText, { color: isLowEnergy ? colors.mutedForeground : colors.primaryForeground }]}>
              {isLowEnergy ? 'REST BEFORE MATCH' : 'ENTER THE ARENA'}
            </Text>
            {!isLowEnergy ? <Feather name="arrow-right" size={17} color={colors.primaryForeground} /> : null}
          </Pressable>
          {isLowEnergy ? (
            <Text style={[styles.helperText, { color: colors.mutedForeground }]}>Nim needs 22 energy to battle. Head back to Care and rest.</Text>
          ) : (
            <Text style={[styles.helperText, { color: colors.mutedForeground }]}>Matches use 22 energy. Every battle earns Bits and experience.</Text>
          )}
        </View>

        {battleResult ? (
          <View style={[styles.resultCard, { borderColor: colors.border, backgroundColor: colors.surfaceRaised }]}>
            <View style={[styles.resultIcon, { backgroundColor: `${colors.primary}22` }]}>
              <Feather name="zap" size={17} color={colors.primary} />
            </View>
            <Text style={[styles.resultText, { color: colors.foreground }]}>{battleResult}</Text>
          </View>
        ) : null}

        <View style={styles.recordSection}>
          <SectionHeading title="Match record" trailing="ALL TIME" />
          <View style={styles.recordRow}>
            <RecordCard label="WINS" value={pet.wins} icon="award" colors={colors} />
            <RecordCard label="MATCHES" value={pet.battles} icon="activity" colors={colors} />
            <RecordCard label="POWER" value={pet.power} icon="zap" colors={colors} />
          </View>
        </View>

        <View style={[styles.tip, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.tipIcon, { backgroundColor: `${colors.warning}20` }]}>
            <Feather name="compass" size={17} color={colors.warning} />
          </View>
          <View style={styles.tipCopy}>
            <Text style={[styles.tipTitle, { color: colors.foreground }]}>A little preparation goes far</Text>
            <Text style={[styles.tipText, { color: colors.mutedForeground }]}>Training raises power; a strong bond helps Nim bounce back from every match.</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function RecordCard({
  label,
  value,
  icon,
  colors,
}: {
  label: string;
  value: number;
  icon: keyof typeof Feather.glyphMap;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[styles.recordCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Feather name={icon} size={15} color={colors.primary} />
      <Text style={[styles.recordValue, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.recordLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 22 },
  rank: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 11, paddingVertical: 9, borderWidth: 1, borderRadius: 13 },
  rankText: { fontSize: 12, fontWeight: '700' },
  matchCard: { padding: 17, borderRadius: 24, borderWidth: 1 },
  matchHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  matchEyebrow: { fontSize: 9, fontWeight: '800', letterSpacing: 1.6, marginBottom: 5 },
  matchTitle: { fontSize: 18, fontWeight: '700', letterSpacing: -0.2 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 6 },
  liveDot: { width: 6, height: 6, borderRadius: 4 },
  liveText: { fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  battleStage: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 21, marginBottom: 17 },
  fighter: { alignItems: 'center', flex: 1, gap: 5 },
  portrait: { width: 108, height: 108, borderRadius: 22, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  fighterName: { fontSize: 13, fontWeight: '700', textAlign: 'center' },
  fighterMeta: { fontSize: 9, fontWeight: '700', letterSpacing: 0.8 },
  versus: { width: 35, height: 35, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  versusText: { fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  energyWrap: { gap: 8, marginBottom: 16 },
  energyCopy: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  energyLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  energyNumber: { fontSize: 11, fontWeight: '700', marginLeft: 'auto' },
  energyTrack: { height: 5, borderRadius: 5, overflow: 'hidden' },
  energyFill: { height: '100%', borderRadius: 5 },
  battleButton: { height: 52, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 11 },
  battleButtonText: { fontSize: 11, fontWeight: '900', letterSpacing: 1.1 },
  helperText: { fontSize: 11, lineHeight: 16, textAlign: 'center', marginTop: 10 },
  resultCard: { borderWidth: 1, borderRadius: 16, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 11 },
  resultIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  resultText: { flex: 1, fontSize: 13, lineHeight: 19, fontWeight: '600' },
  recordSection: { gap: 0 },
  recordRow: { flexDirection: 'row', gap: 9 },
  recordCard: { flex: 1, borderWidth: 1, borderRadius: 17, padding: 13, minHeight: 98, justifyContent: 'space-between' },
  recordValue: { fontSize: 21, fontWeight: '800', marginTop: 2 },
  recordLabel: { fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  tip: { flexDirection: 'row', gap: 11, borderWidth: 1, padding: 14, borderRadius: 17 },
  tipIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  tipCopy: { flex: 1, gap: 4 },
  tipTitle: { fontSize: 13, fontWeight: '700' },
  tipText: { fontSize: 11, lineHeight: 16 },
});
