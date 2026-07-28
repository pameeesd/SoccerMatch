import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

interface FutCardProps {
  rating: number;
  position: string;
  name: string;
  pac: number;
  sho: number;
  pas: number;
  dri: number;
  def: number;
  phy: number;
  rarity?: 'common' | 'rare' | 'legendary';
}

export const FutCard: React.FC<FutCardProps> = ({
  rating,
  position,
  name,
  pac,
  sho,
  pas,
  dri,
  def,
  phy,
  rarity = 'rare',
}) => {
  const getBorderColor = () => {
    switch (rarity) {
      case 'legendary': return theme.colors.rarity.legendary;
      case 'rare': return theme.colors.rarity.rare;
      default: return theme.colors.brand.primary;
    }
  };

  return (
    <View style={[styles.card, { borderColor: getBorderColor() }]}>
      <View style={styles.header}>
        <Text style={styles.rating}>{rating}</Text>
        <Text style={styles.position}>{position}</Text>
      </View>
      <Text style={styles.name}>{name.toUpperCase()}</Text>
      <View style={styles.statsGrid}>
        <Text style={styles.stat}>PAC {pac}</Text>
        <Text style={styles.stat}>SHO {sho}</Text>
        <Text style={styles.stat}>PAS {pas}</Text>
        <Text style={styles.stat}>DRI {dri}</Text>
        <Text style={styles.stat}>DEF {def}</Text>
        <Text style={styles.stat}>PHY {phy}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.bg.surfaceRaised,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[4],
    borderWidth: 2,
    alignItems: 'center',
    width: 220,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: theme.spacing[2],
  },
  rating: {
    fontSize: 28,
    fontWeight: '900',
    color: theme.colors.brand.primary,
    marginRight: 6,
  },
  position: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text.secondary,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[3],
    letterSpacing: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  stat: {
    width: '48%',
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.text.muted,
    marginBottom: 4,
  },
});
