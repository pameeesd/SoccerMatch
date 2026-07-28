import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Button, StatusBadge } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const OrgHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backShowcaseBtn} onPress={logout}>
        <Text style={styles.backShowcaseText}>⬅️ Menú de Pantallas Figma</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Gestión de Torneos 🏆</Text>
          <Text style={styles.sub}>Organización: {user?.fullName || 'Liga Biobío 2026'}</Text>
        </View>
      </View>

      <Card>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.tournName}>Copa Apertura Biobío 2026</Text>
            <Text style={styles.tournSub}>16 Equipos | Fecha 8 de 15</Text>
          </View>
          <StatusBadge status="active" label="En Desarrollo" />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>🥇 Tabla de Posiciones Oficial (Grupo A)</Text>
      <Card>
        <View style={styles.tableHeader}>
          <Text style={[styles.th, { flex: 2 }]}>Equipo</Text>
          <Text style={styles.th}>PTS</Text>
          <Text style={styles.th}>PJ</Text>
          <Text style={styles.th}>DIF</Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={[styles.tdName, { flex: 2 }]}>1. Real Biobío</Text>
          <Text style={styles.tdBold}>21</Text>
          <Text style={styles.td}>8</Text>
          <Text style={styles.td}>+14</Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={[styles.tdName, { flex: 2 }]}>2. Dep. Concepción</Text>
          <Text style={styles.tdBold}>18</Text>
          <Text style={styles.td}>8</Text>
          <Text style={styles.td}>+9</Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={[styles.tdName, { flex: 2 }]}>3. Atletico Sur</Text>
          <Text style={styles.tdBold}>15</Text>
          <Text style={styles.td}>8</Text>
          <Text style={styles.td}>+4</Text>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>⏱️ Consola de Árbitro / Marcador en Vivo</Text>
      <Card style={{ backgroundColor: theme.colors.bg.surfaceRaised }}>
        <Text style={styles.consoleTitle}>Mesa de Control — Cargar Resultados</Text>
        <Text style={styles.consoleDesc}>Actualiza goles, faltas y tarjetas en tiempo real para las ligas.</Text>
        <Button title="Abrir Consola de Marcador" style={{ marginTop: theme.spacing[3] }} />
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  backShowcaseBtn: { backgroundColor: theme.colors.bg.surfaceRaised, paddingVertical: 8, paddingHorizontal: 12, borderRadius: theme.radius.pill, alignSelf: 'flex-start', marginBottom: theme.spacing[3], borderWidth: 1, borderColor: theme.colors.border.brand },
  backShowcaseText: { color: theme.colors.brand.primary, fontSize: 12, fontWeight: '800' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[4] },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text.primary },
  sub: { fontSize: 13, color: theme.colors.brand.primary, marginTop: 2, fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tournName: { fontSize: 16, fontWeight: '800', color: theme.colors.text.primary },
  tournSub: { fontSize: 12, color: theme.colors.text.secondary, marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginTop: theme.spacing[4], marginBottom: theme.spacing[2] },
  tableHeader: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: theme.colors.border.subtle, paddingBottom: 6, marginBottom: 4 },
  th: { fontSize: 12, fontWeight: '700', color: theme.colors.brand.primary, flex: 1, textAlign: 'center' },
  tableRow: { flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: theme.colors.border.subtle },
  tdName: { fontSize: 13, fontWeight: '600', color: theme.colors.text.primary },
  tdBold: { fontSize: 13, fontWeight: '800', color: theme.colors.brand.neonAccent, flex: 1, textAlign: 'center' },
  td: { fontSize: 13, color: theme.colors.text.secondary, flex: 1, textAlign: 'center' },
  consoleTitle: { fontSize: 15, fontWeight: '700', color: theme.colors.text.primary },
  consoleDesc: { fontSize: 13, color: theme.colors.text.secondary, marginTop: 2 },
});
