import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CreatureArt } from '@/components/CreatureArt';
import { LoadingState, PageTitle } from '@/components/GameUI';
import { usePet } from '@/context/PetContext';
import { useColors } from '@/hooks/useColors';

const FORMS = [
  { name: 'Nim', title: 'Signal Hatchling', stage: 0, detail: 'A curious spark that follows every sound.', unlock: 'FIRST CONTACT', power: '12' },
  { name: 'Voltling', title: 'Data Sprout', stage: 1, detail: 'A lively form that appears after steady training.', unlock: 'REACH 60 XP', power: '26' },
  { name: 'Riftwing', title: 'Signal Guardian', stage: 2, detail: 'A rare guardian shaped by battles and care.', unlock: 'REACH 170 XP', power: '44' },
];

export default function GuideScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { pet, ready } = usePet();
  const topInset = Platform.OS === 'web' ? Math.max(67, insets.top) : insets.top;
  const bottomInset = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 12);

  if (!ready) return <LoadingState />;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <LinearGradient colors={[colors.surfaceRaised, colors.background]} style={StyleSheet.absoluteFill} />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: topInset + 18, paddingBottom: bottomInset + 106 }]}
        showsVerticalScrollIndicator={false}
      >
        <PageTitle eyebrow="CREATURE ARCHIVE" title="Field Guide" trailing={
          <View style={[styles.countBadge, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="layers" size={14} color={colors.primary} />
            <Text style={[styles.countText, { color: colors.foreground }]}>{pet.stage + 1} / {FORMS.length}</Text>
          </View>
        } />
        <Text style={[styles.intro, { color: colors.mutedForeground }]}>
          Every form begins with a signal. Care, training, and time shape what your companion becomes.
        </Text>

        <View style={styles.formList}>
          {FORMS.map((form) => {
            const unlocked = pet.stage >= form.stage;
            const current = pet.stage === form.stage;
            return (
              <View
                key={form.name}
                style={[
                  styles.formCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: current ? `${colors.primary}88` : colors.border,
                    opacity: unlocked ? 1 : 0.64,
                  },
                ]}
              >
                <View style={styles.formTop}>
                  <View style={[styles.formArt, { backgroundColor: colors.surfaceRaised }]}>
                    <CreatureArt stage={form.stage} size={115} alternate={form.stage === 2} colors={colors} />
                    {!unlocked ? (
                      <View style={[styles.lock, { backgroundColor: `${colors.background}dd` }]}>
                        <Feather name="lock" size={17} color={colors.mutedForeground} />
                      </View>
                    ) : null}
                  </View>
                  <View style={styles.formCopy}>
                    <View style={styles.formMetaRow}>
                      <Text style={[styles.formStage, { color: colors.primary }]}>FORM 0{form.stage + 1}</Text>
                      {current ? (
                        <View style={[styles.currentBadge, { backgroundColor: `${colors.primary}20` }]}>
                          <Text style={[styles.currentText, { color: colors.primary }]}>CURRENT</Text>
                        </View>
                      ) : null}
                    </View>
                    <Text style={[styles.formName, { color: colors.foreground }]}>{form.name}</Text>
                    <Text style={[styles.formTitle, { color: colors.mutedForeground }]}>{form.title}</Text>
                    <Text style={[styles.formDetail, { color: colors.mutedForeground }]}>{form.detail}</Text>
                  </View>
                </View>
                <View style={[styles.formFooter, { borderTopColor: colors.border }]}>
                  <View style={styles.unlockCopy}>
                    <Feather name={unlocked ? 'check-circle' : 'lock'} size={13} color={unlocked ? colors.success : colors.mutedForeground} />
                    <Text style={[styles.unlockText, { color: unlocked ? colors.success : colors.mutedForeground }]}>
                      {unlocked ? 'DISCOVERED' : form.unlock}
                    </Text>
                  </View>
                  <View style={styles.powerCopy}>
                    <Feather name="zap" size={12} color={colors.warning} />
                    <Text style={[styles.powerText, { color: colors.foreground }]}>{form.power}</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        <View style={[styles.journalCard, { backgroundColor: colors.surfaceRaised, borderColor: colors.border }]}>
          <View style={styles.journalTitleRow}>
            <View style={[styles.journalIcon, { backgroundColor: `${colors.creatureAlt}22` }]}>
              <Feather name="book-open" size={16} color={colors.creatureAlt} />
            </View>
            <View>
              <Text style={[styles.journalTitle, { color: colors.foreground }]}>Your journey</Text>
              <Text style={[styles.journalSubtitle, { color: colors.mutedForeground }]}>A record of the little moments</Text>
            </View>
          </View>
          <View style={styles.journalEntries}>
            {pet.journal.slice(0, 4).map((entry, index) => (
              <View key={`${entry}-${index}`} style={styles.journalEntry}>
                <View style={[styles.journalDot, { backgroundColor: index === 0 ? colors.primary : colors.border }]} />
                <Text style={[styles.journalText, { color: index === 0 ? colors.foreground : colors.mutedForeground }]}>{entry}</Text>
              </View>
            ))}
          </View>
          <View style={styles.summaryRow}>
            <SummaryMetric label="TOTAL XP" value={pet.xp} colors={colors} />
            <SummaryMetric label="BATTLES" value={pet.battles} colors={colors} />
            <SummaryMetric label="BOND" value={pet.bond} colors={colors} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function SummaryMetric({
  label,
  value,
  colors,
}: {
  label: string;
  value: number;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.summaryMetric}>
      <Text style={[styles.summaryValue, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 16 },
  countBadge: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 11, paddingVertical: 9, borderWidth: 1, borderRadius: 13 },
  countText: { fontSize: 12, fontWeight: '700' },
  intro: { fontSize: 13, lineHeight: 20, marginTop: -8, marginBottom: 2, maxWidth: 330 },
  formList: { gap: 12 },
  formCard: { borderWidth: 1, borderRadius: 22, overflow: 'hidden' },
  formTop: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 13 },
  formArt: { width: 112, height: 112, borderRadius: 17, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  lock: { position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' },
  formCopy: { flex: 1, minHeight: 92, justifyContent: 'center' },
  formMetaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  formStage: { fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  currentBadge: { borderRadius: 6, paddingHorizontal: 6, paddingVertical: 4 },
  currentText: { fontSize: 8, fontWeight: '800', letterSpacing: 0.6 },
  formName: { fontSize: 17, fontWeight: '800', marginBottom: 2 },
  formTitle: { fontSize: 10, fontWeight: '600', marginBottom: 7 },
  formDetail: { fontSize: 10, lineHeight: 15 },
  formFooter: { borderTopWidth: 1, paddingHorizontal: 14, paddingVertical: 11, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  unlockCopy: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  unlockText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.8 },
  powerCopy: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  powerText: { fontSize: 11, fontWeight: '700' },
  journalCard: { borderWidth: 1, borderRadius: 20, padding: 15, marginTop: 2 },
  journalTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 15 },
  journalIcon: { width: 35, height: 35, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  journalTitle: { fontSize: 14, fontWeight: '700' },
  journalSubtitle: { fontSize: 10, marginTop: 2 },
  journalEntries: { gap: 12, marginBottom: 15 },
  journalEntry: { flexDirection: 'row', gap: 9, alignItems: 'flex-start' },
  journalDot: { width: 6, height: 6, borderRadius: 4, marginTop: 5 },
  journalText: { flex: 1, fontSize: 11, lineHeight: 16 },
  summaryRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#ffffff15', paddingTop: 13 },
  summaryMetric: { flex: 1, gap: 3 },
  summaryValue: { fontSize: 16, fontWeight: '800' },
  summaryLabel: { fontSize: 8, fontWeight: '800', letterSpacing: 0.9 },
});
