import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/theme';

export function LogoSoccerMatch() {
  return (
    <View style={styles.row}>
      <Text style={styles.soccer}>SOCCER</Text>
      <Text style={styles.match}>MATCH</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  // DS: SOCCER Montserrat Bold (tracking 0.5) · MATCH Montserrat SemiBold (tracking 4)
  soccer: { fontFamily: theme.fonts.brandBold, fontSize: 16, letterSpacing: 0.5, color: theme.colors.text.primary },
  match: { fontFamily: theme.fonts.brandSemibold, fontSize: 12, letterSpacing: 4, color: theme.colors.brand.primary },
});
export default LogoSoccerMatch;
