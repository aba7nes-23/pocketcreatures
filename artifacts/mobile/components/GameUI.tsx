import { Feather } from '@expo/vector-icons';
import React, { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';

export function LoadingState() {
  const colors = useColors();
  return (
    <View style={[styles.loading, { backgroundColor: colors.background }]}>
      <ActivityIndicator color={colors.primary} />
      <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>Waking your creature…</Text>
    </View>
  );
}

export function PageTitle({
  eyebrow,
  title,
  trailing,
}: {
  eyebrow: string;
  title: string;
  trailing?: ReactNode;
}) {
  const colors = useColors();
  return (
    <View style={styles.pageTitle}>
      <View>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>{eyebrow}</Text>
        <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
      </View>
      {trailing}
    </View>
  );
}

export function MetricBar({
  label,
  value,
  icon,
  tint,
}: {
  label: string;
  value: number;
  icon: keyof typeof Feather.glyphMap;
  tint: string;
}) {
  const colors = useColors();
  return (
    <View style={styles.metric}>
      <View style={styles.metricTop}>
        <View style={styles.metricLabel}>
          <Feather name={icon} size={14} color={tint} />
          <Text style={[styles.metricText, { color: colors.mutedForeground }]}>{label}</Text>
        </View>
        <Text style={[styles.metricValue, { color: colors.foreground }]}>{Math.round(value)}%</Text>
      </View>
      <View style={[styles.track, { backgroundColor: colors.muted }]}>
        <View
          style={[
            styles.fill,
            {
              width: `${Math.max(0, Math.min(100, value))}%`,
              backgroundColor: tint,
            },
          ]}
        />
      </View>
    </View>
  );
}

export function ActionButton({
  label,
  detail,
  icon,
  tint,
  onPress,
  disabled = false,
}: {
  label: string;
  detail: string;
  icon: keyof typeof Feather.glyphMap;
  tint: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}. ${detail}`}
      testID={`action-${label.toLowerCase()}`}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.action,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: disabled ? 0.45 : pressed ? 0.78 : 1,
          transform: [{ scale: pressed && !disabled ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={[styles.actionIcon, { backgroundColor: `${tint}22` }]}>
        <Feather name={icon} size={18} color={tint} />
      </View>
      <View style={styles.actionCopy}>
        <Text style={[styles.actionTitle, { color: colors.foreground }]}>{label}</Text>
        <Text style={[styles.actionDetail, { color: colors.mutedForeground }]}>{detail}</Text>
      </View>
      <Feather name="arrow-up-right" size={16} color={colors.mutedForeground} />
    </Pressable>
  );
}

export function SectionHeading({
  title,
  trailing,
}: {
  title: string;
  trailing?: string;
}) {
  const colors = useColors();
  return (
    <View style={styles.sectionHeading}>
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{title}</Text>
      {trailing ? <Text style={[styles.sectionTrailing, { color: colors.mutedForeground }]}>{trailing}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
  },
  pageTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 7,
  },
  title: {
    fontSize: 29,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  metric: {
    flex: 1,
    gap: 8,
  },
  metricTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metricLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.7,
  },
  metricValue: {
    fontSize: 11,
    fontWeight: '700',
  },
  track: {
    height: 6,
    borderRadius: 6,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 6,
  },
  action: {
    minHeight: 72,
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  actionIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCopy: {
    flex: 1,
    gap: 3,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  actionDetail: {
    fontSize: 11,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  sectionTrailing: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
  },
});
