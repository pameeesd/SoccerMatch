import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import type { RankingUser } from '../types/stats.types';

export interface PodiumHeaderProps {
  podium: RankingUser[];
}

/**
 * PodiumHeader — Podio Top 3 1:1 con Figma (Jugador / Estadísticas / Ranking).
 * Incluye resplandor verde de fondo (glow aura), marcos en oro/plata/bronce,
 * etiquetas #1/#2/#3 integradas e insignias tipo pill con nombres.
 */
export function PodiumHeader({ podium }: PodiumHeaderProps) {
  const first = podium.find((p) => p.rank === 1) || { name: 'Lucas Assadi', rating: 9.8 };
  const second = podium.find((p) => p.rank === 2) || { name: 'Martín Martínez', rating: 9.7 };
  const third = podium.find((p) => p.rank === 3) || { name: 'Hernán Hernández', rating: 9.7 };

  return (
    <View style={styles.container}>
      {/* Resplandor Verde Ambiente de Fondo (Glow Aura detrás del #1) */}
      <View style={styles.glowAura}>
        <Svg height="160" width="220">
          <Defs>
            <RadialGradient
              id="greenGlow"
              cx="50%"
              cy="50%"
              rx="50%"
              ry="50%"
              fx="50%"
              fy="50%"
              gradientUnits="userSpaceOnUse"
            >
              <Stop offset="0%" stopColor="#00D46A" stopOpacity="0.45" />
              <Stop offset="60%" stopColor="#00D46A" stopOpacity="0.15" />
              <Stop offset="100%" stopColor="#00D46A" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="220" height="160" fill="url(#greenGlow)" />
        </Svg>
      </View>

      {/* Puesto #2: Plata (Izquierda) */}
      <View style={[styles.podiumCol, styles.sideCol]}>
        <View style={[styles.circleOuter, styles.silverBorder]}>
          <Icon name="person" size="md" color="#A0A8B0" />
          <View style={styles.silverBadge}>
            <Text style={styles.silverBadgeText}>#2</Text>
          </View>
        </View>
        <View style={styles.silverNamePill}>
          <Text variant="label.xs" numberOfLines={1} style={styles.silverNameText}>
            {second.name}
          </Text>
        </View>
      </View>

      {/* Puesto #1: Oro (Centro, con corona dorada y resplandor) */}
      <View style={[styles.podiumCol, styles.centerCol]}>
        <View style={styles.crownContainer}>
          <Icon name="crown" size="sm" color="#F5C242" />
        </View>
        <View style={[styles.circleOuter, styles.goldBorder]}>
          <Icon name="person" size="lg" color="#F5C242" />
          <View style={styles.goldBadge}>
            <Text style={styles.goldBadgeText}>#1</Text>
          </View>
        </View>
        <View style={styles.goldNamePill}>
          <Text variant="label.xs" numberOfLines={1} style={styles.goldNameText}>
            {first.name}
          </Text>
        </View>
      </View>

      {/* Puesto #3: Bronce (Derecha) */}
      <View style={[styles.podiumCol, styles.sideCol]}>
        <View style={[styles.circleOuter, styles.bronzeBorder]}>
          <Icon name="person" size="md" color="#C88A4B" />
          <View style={styles.bronzeBadge}>
            <Text style={styles.bronzeBadgeText}>#3</Text>
          </View>
        </View>
        <View style={styles.bronzeNamePill}>
          <Text variant="label.xs" numberOfLines={1} style={styles.bronzeNameText}>
            {third.name}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingVertical: 16,
    position: 'relative',
    marginVertical: 4,
    gap: 12,
  },
  glowAura: {
    position: 'absolute',
    top: -10,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 0,
  },
  podiumCol: {
    alignItems: 'center',
    zIndex: 1,
  },
  centerCol: {
    marginBottom: 8,
  },
  sideCol: {
    marginBottom: 0,
  },
  crownContainer: {
    marginBottom: -2,
    zIndex: 2,
  },
  circleOuter: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#161B18',
    position: 'relative',
  },
  goldBorder: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 3,
    borderColor: '#E2B13C',
    shadowColor: '#E2B13C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  silverBorder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2.5,
    borderColor: '#7A8288',
  },
  bronzeBorder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2.5,
    borderColor: '#BA7E44',
  },
  goldBadge: {
    position: 'absolute',
    bottom: 4,
    backgroundColor: '#E2B13C',
    paddingHorizontal: 8,
    paddingVertical: 1,
    borderRadius: 10,
  },
  goldBadgeText: {
    color: '#2A1F00',
    fontWeight: '900',
    fontSize: 12,
  },
  silverBadge: {
    position: 'absolute',
    bottom: 3,
    backgroundColor: '#7A8288',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 8,
  },
  silverBadgeText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 10,
  },
  bronzeBadge: {
    position: 'absolute',
    bottom: 3,
    backgroundColor: '#BA7E44',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 8,
  },
  bronzeBadgeText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 10,
  },
  goldNamePill: {
    backgroundColor: '#E2B13C',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    marginTop: 6,
    maxWidth: 110,
  },
  goldNameText: {
    color: '#1A1400',
    fontWeight: '700',
    fontSize: 11,
  },
  silverNamePill: {
    backgroundColor: '#6A727A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    marginTop: 6,
    maxWidth: 100,
  },
  silverNameText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 10,
  },
  bronzeNamePill: {
    backgroundColor: '#A86C32',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    marginTop: 6,
    maxWidth: 100,
  },
  bronzeNameText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 10,
  },
});

export default PodiumHeader;
