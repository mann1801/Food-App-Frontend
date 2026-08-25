import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { healthService } from '../services/healthService';
import { colors, spacing, space, radius, shadows, textStyles } from '../theme';
import type { HealthData } from '../types';

// ─── Types ────────────────────────────────────────────────────────────────────

type ConnectionStatus = 'idle' | 'loading' | 'connected' | 'error';

interface StatusState {
  status: ConnectionStatus;
  health: HealthData | null;
  errorMessage: string | null;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * HomeScreen — Phase 0 foundation screen.
 *
 * Displays the application shell and verifies frontend ↔ backend connectivity
 * by calling the health endpoint. In Phase 1, this becomes the main feed.
 */
export default function HomeScreen(): React.JSX.Element {
  const [state, setState] = useState<StatusState>({
    status: 'idle',
    health: null,
    errorMessage: null,
  });

  const checkConnection = useCallback(async () => {
    setState(prev => ({ ...prev, status: 'loading', errorMessage: null }));

    const result = await healthService.check();

    if (result.ok) {
      setState({ status: 'connected', health: result.data, errorMessage: null });
    } else {
      setState({
        status: 'error',
        health: null,
        errorMessage: result.error.message,
      });
    }
  }, []);

  useEffect(() => {
    void checkConnection();
  }, [checkConnection]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
      />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ─── Header ──────────────────────────────────────────────────── */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoEmoji}>🥗</Text>
          </View>
          <Text style={styles.appName}>Food AI</Text>
          <Text style={styles.tagline}>
            Your intelligent foods companions
          </Text>
        </View>

        {/* ─── API Status Card ──────────────────────────────────────────── */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>BACKEND STATUS</Text>
          <View style={styles.statusRow}>
            <StatusIndicator status={state.status} />
            <Text style={styles.statusText}>
              {getStatusLabel(state.status)}
            </Text>
          </View>

          {state.status === 'loading' && (
            <ActivityIndicator
              size="small"
              color={colors.brand.primary}
              style={styles.loader}
            />
          )}

          {state.status === 'connected' && state.health && (
            <View style={styles.detailGrid}>
              <DetailRow label="Environment" value={state.health.environment} />
              <DetailRow label="Status" value={state.health.status} />
              <DetailRow
                label="Server uptime"
                value={`${state.health.uptime}s`}
              />
              <DetailRow
                label="Timestamp"
                value={new Date(state.health.timestamp).toLocaleTimeString()}
              />
            </View>
          )}

          {state.status === 'error' && (
            <Text style={styles.errorText}>{state.errorMessage}</Text>
          )}

          {state.status !== 'loading' && (
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => void checkConnection()}
              activeOpacity={0.75}
            >
              <Text style={styles.retryButtonText}>
                {state.status === 'error' ? 'Retry' : 'Refresh'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ─── Phase 0 Info Card ────────────────────────────────────────── */}
        <View style={[styles.card, styles.infoCard]}>
          <Text style={styles.infoTitle}>Phase 0 — Foundation</Text>
          <Text style={styles.infoBody}>
            The technical foundation is ready. Phase 1 will bring product
            scanning, barcode lookup, nutrition intelligence, and a full
            feature set.
          </Text>

          <View style={styles.featureList}>
            {PHASE_0_FEATURES.map((feature) => (
              <View key={feature} style={styles.featureItem}>
                <Text style={styles.checkmark}>✓</Text>
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusIndicator({
  status,
}: {
  status: ConnectionStatus;
}): React.JSX.Element {
  const dotColor = {
    idle: colors.status.info,
    loading: colors.brand.accent,
    connected: colors.status.success,
    error: colors.status.error,
  }[status];

  return <View style={[styles.statusDot, { backgroundColor: dotColor }]} />;
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}): React.JSX.Element {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getStatusLabel(status: ConnectionStatus): string {
  return {
    idle: 'Not checked',
    loading: 'Connecting…',
    connected: 'Connected',
    error: 'Unreachable',
  }[status];
}

const PHASE_0_FEATURES = [
  'React Native + TypeScript',
  'React Navigation',
  'Express + TypeScript backend',
  'PostgreSQL + Sequelize ORM',
  'Centralized API client',
  'Design system & theme',
  'Environment configuration',
  'Error handling framework',
];

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: space.screenHorizontal,
    paddingTop: space.screenVertical,
    paddingBottom: spacing['6'],
  },

  // Header
  header: {
    alignItems: 'center',
    paddingVertical: spacing['4'],
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: radius.xl,
    backgroundColor: colors.brand.tint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing['2'],
    ...shadows.md,
  },
  logoEmoji: {
    fontSize: 40,
  },
  appName: {
    ...textStyles.h1,
    color: colors.text.accent,
    marginBottom: spacing['0.5'],
  },
  tagline: {
    ...textStyles.body,
    color: colors.text.secondary,
  },

  // Card
  card: {
    backgroundColor: colors.background.card,
    borderRadius: radius.lg,
    padding: space.cardPaddingLarge,
    marginBottom: spacing['2'],
    ...shadows.sm,
  },
  cardLabel: {
    ...textStyles.overline,
    color: colors.text.tertiary,
    marginBottom: spacing['1.5'],
  },

  // Status
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing['1'],
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: radius.full,
    marginRight: space.iconGap,
  },
  statusText: {
    ...textStyles.h4,
    color: colors.text.primary,
  },
  loader: {
    marginTop: spacing['1'],
  },
  errorText: {
    ...textStyles.body,
    color: colors.status.error,
    marginTop: spacing['1'],
  },

  // Detail grid
  detailGrid: {
    marginTop: spacing['1.5'],
    paddingTop: spacing['1.5'],
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    gap: spacing['1'],
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    ...textStyles.caption,
    color: colors.text.secondary,
  },
  detailValue: {
    ...textStyles.caption,
    color: colors.text.primary,
    fontWeight: '500',
  },

  // Retry button
  retryButton: {
    marginTop: spacing['2'],
    paddingVertical: space.buttonPaddingVerticalSm,
    paddingHorizontal: space.buttonPaddingHorizontalSm,
    backgroundColor: colors.brand.tint,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  retryButtonText: {
    ...textStyles.buttonSm,
    color: colors.brand.primary,
  },

  // Info card
  infoCard: {
    backgroundColor: colors.background.accent,
  },
  infoTitle: {
    ...textStyles.h4,
    color: colors.brand.primary,
    marginBottom: spacing['1'],
  },
  infoBody: {
    ...textStyles.body,
    color: colors.text.secondary,
    marginBottom: spacing['2'],
    lineHeight: 20,
  },

  // Feature list
  featureList: {
    gap: spacing['0.5'],
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkmark: {
    fontSize: 12,
    color: colors.brand.accent,
    marginRight: space.iconGap,
    fontWeight: '700',
  },
  featureText: {
    ...textStyles.body,
    color: colors.text.secondary,
  },
});
