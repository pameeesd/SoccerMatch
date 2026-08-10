import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';
import type { RankingUser } from '../types/stats.types';

export interface LeaderboardTableProps {
  users: RankingUser[];
}

/**
 * LeaderboardTable — Tabla de ranking de jugadores 1:1 con Figma.
 * Renderiza tarjetas individuales por fila con divisores verticales
 * y destaca el puesto #54 del usuario con verde neón.
 */
export function LeaderboardTable({ users }: LeaderboardTableProps) {
  return (
    <View style={styles.container}>
      {/* Encabezado de la Tabla */}
      <View style={styles.tableHeader}>
        <Text variant="label.xs" color="muted" style={styles.colRankHeader}>
          #
        </Text>
        <Text variant="label.xs" color="muted" style={styles.colPlayerHeader}>
          Jugador
        </Text>
        <Text variant="label.xs" color="muted" style={styles.colRatingHeader}>
          Nota
        </Text>
      </View>

      {/* Lista de Filas */}
      <View style={styles.rowsList}>
        {users.map((item) => {
          const isCurrent = !!item.isCurrentUser;
          return (
            <View
              key={`rank-row-${item.rank}`}
              style={[styles.rowCard, isCurrent && styles.currentRowCard]}
            >
              {/* Columna 1: Puesto # */}
              <View style={styles.colRank}>
                <Text
                  variant="body.sm"
                  style={[styles.colRankText, isCurrent && styles.currentText]}
                >
                  {item.rank}
                </Text>
              </View>

              {/* Divisor Vertical 1 */}
              <View style={[styles.verticalDivider, isCurrent && styles.currentDivider]} />

              {/* Columna 2: Nombre de Jugador */}
              <View style={styles.colPlayer}>
                <Text
                  variant="body.sm"
                  style={[styles.colPlayerText, isCurrent && styles.currentText]}
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
              </View>

              {/* Divisor Vertical 2 */}
              <View style={[styles.verticalDivider, isCurrent && styles.currentDivider]} />

              {/* Columna 3: Nota */}
              <View style={styles.colRating}>
                <Text
                  variant="body.sm"
                  style={[styles.colRatingText, isCurrent && styles.currentText]}
                >
                  {item.rating.toFixed(1)}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: theme.spacing[2],
    gap: theme.spacing[2],
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
    marginBottom: 2,
  },
  colRankHeader: {
    width: 36,
    textAlign: 'center',
  },
  colPlayerHeader: {
    flex: 1,
    textAlign: 'center',
  },
  colRatingHeader: {
    width: 48,
    textAlign: 'center',
  },
  rowsList: {
    gap: 8,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.radius.md,
    height: 44,
    paddingHorizontal: theme.spacing[2],
  },
  currentRowCard: {
    backgroundColor: '#083820',
    borderColor: theme.colors.brand.primary,
    borderWidth: 1.5,
  },
  verticalDivider: {
    width: 1,
    height: '60%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  currentDivider: {
    backgroundColor: 'rgba(0, 212, 106, 0.3)',
  },
  colRank: {
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colPlayer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing[2],
  },
  colRating: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colRankText: {
    color: theme.colors.text.secondary,
    fontWeight: '600',
    fontSize: 13,
  },
  colPlayerText: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
  },
  colRatingText: {
    color: theme.colors.brand.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  currentText: {
    color: theme.colors.brand.primary,
    fontWeight: '800',
  },
});

export default LeaderboardTable;
