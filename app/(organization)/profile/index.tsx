import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { theme } from '@/theme';
import { Screen } from '@/components/layout';
import { Text, Icon, Avatar, Divider } from '@/components/ui';

/**
 * Perfil de la Organización. Agrupa lo "administrativo" que no es por-torneo:
 * Configuración (perfil, personal/staff, reglamentos) y Sedes vinculadas.
 */
const ITEMS = [
  { href: '/(organization)/profile/settings', label: 'Configuración', icon: 'settings' as const, hint: 'Perfil, personal, reglamentos' },
  { href: '/(organization)/profile/venues', label: 'Sedes vinculadas', icon: 'business' as const, hint: 'Sedes propias y externas' },
];

export default function OrgProfileRoute() {
  return (
    <Screen>
      <View style={styles.header}>
        <Avatar name="Organización" size="xl" />
        <Text variant="headline.md">Mi organización</Text>
        <Text variant="body.sm" color="muted">Panel administrativo</Text>
      </View>

      <View style={styles.list}>
        {ITEMS.map((it, i) => (
          <View key={it.href}>
            {i > 0 ? <Divider /> : null}
            <Link href={it.href as any} asChild>
              <Pressable style={styles.row}>
                <Icon name={it.icon} color={theme.colors.text.secondary} />
                <View style={styles.rowText}>
                  <Text variant="body.lg">{it.label}</Text>
                  <Text variant="body.sm" color="muted">{it.hint}</Text>
                </View>
                <Icon name="chevron-right" color={theme.colors.text.muted} />
              </Pressable>
            </Link>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: theme.spacing[2], paddingVertical: theme.spacing[6] },
  list: { backgroundColor: theme.colors.bg.surface, borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.colors.border.subtle },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3] },
  rowText: { flex: 1, gap: 2 },
});
