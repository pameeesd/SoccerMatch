import { Link, Stack } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui';

export default function NotFound() {
  return (
    <>
      <Stack.Screen options={{ title: 'No encontrado' }} />
      <View style={styles.box}>
        <Text variant="headline.md">Esta pantalla no existe</Text>
        <Link href="/" style={styles.link}>
          <Text variant="label.md" style={{ color: theme.colors.brand.primary }}>Volver al inicio</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: theme.spacing[4] },
  link: { paddingVertical: theme.spacing[3] },
});
