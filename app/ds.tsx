import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';

import { Screen } from '@/components/layout';
import {
  // primitivos (tier 1)
  Text,
  Button,
  Input,
  Card,
  Badge,
  Avatar,
  Chip,
  Divider,
  Icon,
  type IconName,
  IconPlaceHolder,
  InlineSvg,
  EmptyState,
  Skeleton,
  SkeletonRow,
  SkeletonCard,
  Rating,
  ResultDot,
  Toggle,
  Checkbox,
  SegmentedControl,
  Tabs,
  Pill,
  // composites (tier 2)
  SectionHeader,
  MatchCard,
  PlayerRow,
  StatTile,
  FutCard,
  LeagueCard,
  SearchCard,
  ClanCard,
  EquipoCard,
  GoleadorCard,
  EntrenadorCard,
  AchievementCard,
  FilaAmigo,
  FilaAnadir,
  Toast,
  ErrorState,
  // navigation
  BottomNavigation,
  BottomNavigationItem,
  TopAppBar,
  BackButton,
  SearchHeader,
  type BottomTab,
  // home
  DateSelector,
  NewsCardCompact,
  NewsSection,
  MatchSection,
  // lists & profile
  SettingsSection,
  SettingsItem,
  ToggleItem,
  DangerAction,
  ProfileSummaryCard,
  PlayerProfileHeader,
  PerformanceChartCard,
  StatCard,
  StatsGrid,
  RecentMatchesSection,
  ProfileClubCard,
  // match
  AvailabilityCard,
  MatchStatusBadge,
  MatchTeamRow,
  CreateMatchFAB,
  MatchTypeSelector,
  SportModeSelector,
  MatchSettingRow,
  MatchmakingCard,
  MatchLobbyHeader,
  PlayerRosterItem,
  PlayerRosterList,
  LobbyFooterActions,
  LiveScoreboard,
  LiveActionButton,
  LiveActionBar,
  MatchTimelineItem,
  MatchTimeline,
  ResultScoreCard,
  GoalScorerCard,
  RewardCard,
  MVPCard,
  // membership
  MembershipCard,
  MembershipList,
  FeatureLockCard,
  GuestBanner,
} from '@/components';
import { DS_ICONS } from '@/components/ui/dsIcons';
import { BRAND_LOGOS } from '@/components/brand/brandLogos';
import { theme } from '@/theme';

// Fondo definido de la app (el mismo que usa <FondoHero>), para mostrarlo como muestra.
const FONDO_HERO = require('../assets/images/fondo-hero.png');

/**
 * DS — Pantalla catálogo del Design System (solo para desarrollo).
 * -------------------------------------------------------------------------
 * Renderiza en vivo los tokens (theme.ts), el set de íconos (DS_ICONS) y los
 * componentes tier 1 / tier 2, para inspeccionarlos y afinarlos contra Figma
 * sin navegar por el producto. Ruta suelta: /ds.
 *
 * Tokens e íconos se generan POR ITERACIÓN sobre `theme` y `DS_ICONS`, así se
 * mantienen solos al crecer el DS. Los componentes se listan a mano (cada uno
 * tiene props distintas); es el set que irás afinando.
 */

const CATEGORIES = ['Tokens', 'Íconos', 'Componentes', 'Composites'] as const;

export default function DsScreen() {
  const [tab, setTab] = useState(0);

  return (
    <View style={styles.root}>
      {/* Velo oscuro sobre el <FondoHero> global: baja el glow para que
          resalten los títulos blancos y los íconos del catálogo. */}
      <View style={styles.scrim} pointerEvents="none" />

      <Screen scroll={false}>
        <View style={styles.header}>
          <Text variant="display.md">Design System</Text>
          <Text variant="body.sm" color="muted">
            Catálogo en vivo · fuente de verdad: Figma
          </Text>
        </View>

        <View style={styles.segment}>
          <SegmentedControl options={[...CATEGORIES]} value={tab} onChange={setTab} />
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {tab === 0 && <TokensTab />}
          {tab === 1 && <IconsTab />}
          {tab === 2 && <ComponentsTab />}
          {tab === 3 && <CompositesTab />}
          {tab === 4 && <NavigationTab />}
          {tab === 5 && <HomeComponentsTab />}
          {tab === 6 && <ListsComponentsTab />}
          {tab === 7 && <ProfileComponentsTab />}
          {tab === 8 && <MatchComponentsTab />}
          {tab === 9 && <MembershipComponentsTab />}
        </ScrollView>
      </Screen>
    </View>
  );
}

/* ============================================================ Andamiaje == */

/** Bloque de sección con título. */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="label.sm" color="muted" style={styles.sectionTitle}>
        {title}
      </Text>
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

/** Muestra etiquetada: caption arriba + contenido abajo. */
function Specimen({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.specimen}>
      <Text variant="body.sm" color="muted">
        {label}
      </Text>
      {children}
    </View>
  );
}

/** Contenedor en fila con wrap para muestras pequeñas. */
function Wrap({ children }: { children: React.ReactNode }) {
  return <View style={styles.wrap}>{children}</View>;
}

/* ================================================================ Tokens = */

/** Logo de marca en tarjeta, escalado por el aspect de su viewBox. */
function LogoSpecimen({
  label,
  logo,
  height,
  ratio,
}: {
  label: string;
  logo: keyof typeof BRAND_LOGOS;
  height: number;
  ratio: number; // ancho / alto (del viewBox)
}) {
  return (
    <View style={styles.logoCard}>
      <InlineSvg xml={BRAND_LOGOS[logo]} width={height * ratio} height={height} />
      <Text variant="body.sm" color="muted">
        {label}
      </Text>
    </View>
  );
}

function TokensTab() {
  return (
    <>
      <Section title="Marca">
        <Specimen label="Fondo de la app · radial-hero (vector → PNG @3x) · 393×852">
          <View style={styles.fondoPreview}>
            <Image source={FONDO_HERO} style={styles.fondoImg} resizeMode="cover" />
          </View>
        </Specimen>
        <View style={styles.logosRow}>
          <LogoSpecimen label="Balón" logo="ball" height={88} ratio={136 / 132} />
          <LogoSpecimen label="Wordmark (letra)" logo="wordmark" height={48} ratio={98 / 44} />
        </View>
        <LogoSpecimen label="Horizontal (lockup)" logo="horizontal" height={22} ratio={153 / 16} />
      </Section>

      <Section title="Colores">
        {Object.entries(theme.colors).map(([group, entries]) => (
          <View key={group} style={styles.colorGroup}>
            <Text variant="body.mdStrong" style={styles.colorGroupTitle}>
              {group}
            </Text>
            <Wrap>
              {Object.entries(entries as Record<string, string>).map(([name, value]) => (
                <View key={name} style={styles.swatch}>
                  <View style={[styles.swatchBox, { backgroundColor: value }]} />
                  <Text variant="body.sm">{name}</Text>
                  <Text variant="body.sm" color="muted">
                    {value}
                  </Text>
                </View>
              ))}
            </Wrap>
          </View>
        ))}
      </Section>

      <Section title="Tipografía">
        {Object.entries(theme.typography).map(([group, variants]) =>
          Object.keys(variants).map((key) => (
            <Specimen key={`${group}.${key}`} label={`${group}.${key}`}>
              <Text variant={`${group}.${key}` as any} numberOfLines={1}>
                Fútbol 123
              </Text>
            </Specimen>
          )),
        )}
      </Section>

      <Section title="Spacing (base-4)">
        {Object.entries(theme.spacing).map(([token, value]) => (
          <View key={token} style={styles.spacingRow}>
            <Text variant="body.sm" color="muted" style={styles.spacingLabel}>
              {token} · {value}dp
            </Text>
            <View style={[styles.spacingBar, { width: Math.max(value, 2) }]} />
          </View>
        ))}
      </Section>

      <Section title="Radius">
        <Wrap>
          {Object.entries(theme.radius).map(([token, value]) => (
            <View key={token} style={styles.specimen}>
              <View
                style={[
                  styles.radiusBox,
                  { borderRadius: token === 'pill' ? 20 : value },
                ]}
              />
              <Text variant="body.sm" color="muted">
                {token} · {value === 9999 ? '∞' : value}
              </Text>
            </View>
          ))}
        </Wrap>
      </Section>

      <Section title="Tamaños de ícono / avatar">
        <Specimen label="icon xs·sm·md·lg·xl">
          <Wrap>
            {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
              <Icon key={s} name="ball-football" size={s} color={theme.colors.brand.primary} />
            ))}
          </Wrap>
        </Specimen>
        <Specimen label="avatar xs·sm·md·lg·xl">
          <Wrap>
            {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
              <Avatar key={s} name="Lionel Messi" size={s} />
            ))}
          </Wrap>
        </Specimen>
      </Section>
    </>
  );
}

/* ================================================================= Íconos = */

function IconsTab() {
  const names = Object.keys(DS_ICONS).sort();
  return (
    <Section title={`Íconos (${names.length})`}>
      <Wrap>
        {names.map((name) => (
          <View key={name} style={styles.iconCell}>
            <Icon name={name as IconName} size="lg" color={theme.colors.text.primary} />
            <Text variant="body.sm" color="muted" numberOfLines={1} style={styles.iconLabel}>
              {name}
            </Text>
          </View>
        ))}
      </Wrap>
    </Section>
  );
}

/* ============================================================ Componentes = */

function ComponentsTab() {
  const [chip, setChip] = useState(true);
  const [toggle, setToggle] = useState(true);
  const [check, setCheck] = useState(true);
  const [seg, setSeg] = useState(0);
  const [tabIdx, setTabIdx] = useState(0);

  return (
    <>
      <Section title="Button · variantes">
        <Wrap>
          <Button label="Primary" variant="primary" />
          <Button label="Secondary" variant="secondary" />
          <Button label="Tertiary" variant="tertiary" />
          <Button label="Danger" variant="danger" />
          <Button label="Ghost" variant="ghost" />
        </Wrap>
      </Section>

      <Section title="Button · tamaños / estados">
        <Wrap>
          <Button label="Small" size="sm" />
          <Button label="Medium" size="md" />
          <Button label="Large" size="lg" />
        </Wrap>
        <Wrap>
          <Button label="Loading" loading />
          <Button label="Disabled" disabled />
          <Button label="Con ícono" leading={<Icon name="plus" size="sm" color={theme.colors.text.inverse} />} />
        </Wrap>
        <Button label="Block" block />
      </Section>

      <Section title="Input">
        <Input label="Correo" placeholder="tucorreo@ejemplo.com" />
        <Input
          label="Contraseña"
          placeholder="••••••••"
          leading={<Icon name="lock" size="sm" color={theme.colors.text.muted} />}
        />
        <Input label="Con error" placeholder="Valor inválido" error="Este campo es obligatorio" />
        <Input label="Deshabilitado" placeholder="No editable" editable={false} />
      </Section>

      <Section title="Card">
        <Wrap>
          <Card level="surface" style={styles.cardDemo}>
            <Text variant="body.mdStrong">surface</Text>
          </Card>
          <Card level="raised" style={styles.cardDemo}>
            <Text variant="body.mdStrong">raised</Text>
          </Card>
          <Card level="sunken" style={styles.cardDemo}>
            <Text variant="body.mdStrong">sunken</Text>
          </Card>
        </Wrap>
      </Section>

      <Section title="Badge · tonos">
        <Wrap>
          <Badge label="Neutral" tone="neutral" />
          <Badge label="Brand" tone="brand" />
          <Badge label="EN VIVO" tone="live" />
          <Badge label="Warning" tone="warning" />
          <Badge label="Danger" tone="danger" />
          <Badge label="Info" tone="info" />
        </Wrap>
      </Section>

      <Section title="Chip · Pill">
        <Wrap>
          <Chip label="Seleccionable" selected={chip} onPress={() => setChip((v) => !v)} />
          <Chip label="Con contador" count={5} />
          <Chip
            label="Con ícono"
            leading={<Icon name="filter" size="xs" color={theme.colors.text.secondary} />}
          />
          <Chip label="Deshabilitado" disabled />
        </Wrap>
        <Wrap>
          <Pill label="Primary" variant="primary" />
          <Pill label="Secondary" variant="secondary" />
        </Wrap>
      </Section>

      <Section title="Avatar">
        <Wrap>
          <Avatar name="Lionel Messi" size="sm" />
          <Avatar name="Cristiano Ronaldo" size="md" />
          <Avatar name="Kylian Mbappé" size="lg" />
          <Avatar name="Erling Haaland" size="xl" />
        </Wrap>
      </Section>

      <Section title="Rating · ResultDot">
        <Wrap>
          <Rating value="9.2" color="excellent" />
          <Rating value="7.8" color="great" />
          <Rating value="6.1" color="good" />
          <Rating value="4.3" color="poor" />
          <Rating value="8.0" format="ghost" />
        </Wrap>
        <Wrap>
          <ResultDot result="win" />
          <ResultDot result="draw" />
          <ResultDot result="loss" />
        </Wrap>
      </Section>

      <Section title="Toggle · Checkbox">
        <Wrap>
          <Toggle value={toggle} onValueChange={setToggle} />
          <Toggle value={false} disabled />
          <Checkbox checked={check} onChange={setCheck} />
          <Checkbox checked={false} disabled />
        </Wrap>
      </Section>

      <Section title="SegmentedControl · Tabs">
        <SegmentedControl options={['Uno', 'Dos', 'Tres']} value={seg} onChange={setSeg} />
        <Tabs items={['Resumen', 'Stats', 'Historial']} activeIndex={tabIdx} onChange={setTabIdx} />
      </Section>

      <Section title="Divider · IconPlaceHolder">
        <Text variant="body.md">Arriba del divisor</Text>
        <Divider />
        <Text variant="body.md">Debajo del divisor</Text>
        <Wrap>
          <IconPlaceHolder size={20} />
          <IconPlaceHolder size={28} />
        </Wrap>
      </Section>

      <Section title="EmptyState">
        <EmptyState
          icon="ball-football"
          title="Sin partidos"
          description="Aún no tienes partidos programados."
          action={<Button label="Crear partido" size="sm" />}
        />
      </Section>

      <Section title="Skeleton">
        <SkeletonCard />
        <SkeletonRow />
        <Skeleton width={180} height={16} />
      </Section>
    </>
  );
}

/* ============================================================= Composites = */

const MATCH_LIVE: React.ComponentProps<typeof MatchCard>['data'] = {
  id: '1',
  home: { name: 'Real Madrid' },
  away: { name: 'Barcelona' },
  scoreHome: 2,
  scoreAway: 1,
  time: "67'",
  state: 'live',
};
const MATCH_SOON: React.ComponentProps<typeof MatchCard>['data'] = {
  id: '2',
  home: { name: 'Boca Juniors' },
  away: { name: 'River Plate' },
  time: '19:00',
  subtitle: 'Hoy',
  state: 'sooner',
};
const MATCH_FINAL: React.ComponentProps<typeof MatchCard>['data'] = {
  id: '3',
  home: { name: 'Liverpool' },
  away: { name: 'Man City' },
  scoreHome: 1,
  scoreAway: 1,
  subtitle: '28/07',
  state: 'final',
};

const FUT_DATA: React.ComponentProps<typeof FutCard>['data'] = {
  name: 'G. SALAZAR',
  position: 'DEL',
  overall: 87,
  rarity: 'legendary',
  stats: { PJ: 34, GOL: 21, AST: 9, VIC: 76, NOTA: 8.4, MVP: 6 },
};

function CompositesTab() {
  return (
    <>
      <Section title="SectionHeader">
        <SectionHeader title="Próximos partidos" actionLabel="Ver todo" />
      </Section>

      <Section title="MatchCard · estados">
        <MatchCard data={MATCH_LIVE} />
        <View style={styles.gap} />
        <MatchCard data={MATCH_SOON} />
        <View style={styles.gap} />
        <MatchCard data={MATCH_FINAL} />
      </Section>

      <Section title="StatTile">
        <StatTile value={128} label="Partidos jugados" />
        <View style={styles.gap} />
        <StatTile value="76%" label="Efectividad" />
      </Section>

      <Section title="PlayerRow">
        <PlayerRow rank={1} name="G. Salazar" subtitle="Delantero · 21 goles" rating={9.2} leader />
        <PlayerRow rank={2} name="M. Torres" subtitle="Mediocampista · 8 asist." rating={8.1} />
      </Section>

      <Section title="FutCard">
        <View style={styles.center}>
          <FutCard data={FUT_DATA} width={220} />
        </View>
      </Section>

      <Section title="Cards de listado">
        <LeagueCard name="Liga Amateur MX" subtitle="Temporada 2026" starred />
        <View style={styles.gap} />
        <SearchCard name="Club Deportivo Águilas" subtitle="Equipo · 18 miembros" />
        <View style={styles.gap} />
        <ClanCard name="Los Halcones" subtitle="Clan · Nivel 12" rank="#3" />
        <View style={styles.gap} />
        <EquipoCard name="Tiburones FC" subtitle="Equipo · 5v5" rank="#1" />
        <View style={styles.gap} />
        <GoleadorCard name="G. Salazar" goals={21} />
        <View style={styles.gap} />
        <EntrenadorCard name="C. Bianchi" starred />
      </Section>

      <Section title="AchievementCard · rarezas">
        <AchievementCard title="Primer gol" description="Anota tu primer gol" rarity="common" progress={1} />
        <View style={styles.gap} />
        <AchievementCard title="Hat-trick" description="Anota 3 goles en un partido" rarity="rare" progress={0.66} />
        <View style={styles.gap} />
        <AchievementCard title="Leyenda" description="100 partidos jugados" rarity="legendary" progress={0.4} />
      </Section>

      <Section title="Filas de amigos">
        <FilaAmigo name="M. Torres" subtitle="En línea" presence="online" />
        <FilaAmigo name="J. Pérez" subtitle="Hace 2h" presence="offline" />
        <View style={styles.gap} />
        <FilaAnadir name="L. Gómez" subtitle="Sugerido" />
        <FilaAnadir name="A. Ruiz" subtitle="Amigos" added />
      </Section>

      <Section title="Toast · estados">
        <Toast message="Cambios guardados correctamente." type="success" />
        <View style={styles.gap} />
        <Toast message="No se pudo completar la acción." type="error" />
        <View style={styles.gap} />
        <Toast message="Tienes una invitación pendiente." type="info" />
        <View style={styles.gap} />
        <Toast message="Tu sesión está por expirar." type="warning" />
      </Section>

      <Section title="ErrorState">
        <ErrorState />
      </Section>
    </>
  );
}

/* ============================================================= Navegación = */

function NavigationTab() {
  const [activeTab, setActiveTab] = useState<BottomTab>('home');

  return (
    <>
      <Section title="BottomNavigation · 4 estados en vivo">
        <Specimen label="Estado interactivo (cambia de tab al presionar)">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <BottomNavigation activeTab={activeTab} onChange={setActiveTab} />
          </Card>
        </Specimen>
        <Specimen label="1. Home activo">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <BottomNavigation activeTab="home" />
          </Card>
        </Specimen>
        <Specimen label="2. Matches activo">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <BottomNavigation activeTab="matches" />
          </Card>
        </Specimen>
        <Specimen label="3. Stats activo">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <BottomNavigation activeTab="stats" />
          </Card>
        </Specimen>
        <Specimen label="4. Profile activo">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <BottomNavigation activeTab="profile" />
          </Card>
        </Specimen>
      </Section>

      <Section title="TopAppBar · Variantes">
        <Specimen label="Variante: Guest">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <TopAppBar variant="guest" />
          </Card>
        </Specimen>
        <Specimen label="Variante: Player (Logo + Mensajes + Notificaciones)">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <TopAppBar variant="player" />
          </Card>
        </Specimen>
        <Specimen label="Con título de pantalla (Ej: Detalle de Partido)">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <TopAppBar title="Detalle de Partido" showBack />
          </Card>
        </Specimen>
      </Section>

      <Section title="BackButton (Aislado)">
        <Wrap>
          <BackButton />
        </Wrap>
      </Section>

      <Section title="SearchHeader">
        <Specimen label="Header de búsqueda con acciones">
          <Card p={0} style={{ overflow: 'hidden' }}>
            <SearchHeader placeholder="Buscar partidos, equipos o jugadores..." />
          </Card>
        </Specimen>
      </Section>
    </>
  );
}

/* ======================================================== Componentes Home == */

const MOCK_DS_DATES = [
  { id: '1', label: 'EN VIVO', subtitle: '', badge: 'live' },
  { id: '2', label: 'HOY', subtitle: '16/01' },
  { id: '3', label: 'SÁB', subtitle: '17/01' },
  { id: '4', label: 'DOM', subtitle: '18/01' },
];

const MOCK_DS_NEWS = [
  {
    id: 'n1',
    icon: 'ball-football' as const,
    title: 'Torneo de Verano 2026',
    subtitle: 'Hace 2h - SoccerMatch',
  },
];

const MOCK_DS_MATCHES = [
  {
    id: 'm1',
    home: { name: 'U. de Chile' },
    away: { name: 'Colo-Colo' },
    scoreHome: 2,
    scoreAway: 1,
    subtitle: 'LIGA LOCAL - 19:30',
    state: 'live' as const,
  },
];

function HomeComponentsTab() {
  const [selectedDate, setSelectedDate] = useState('2');

  return (
    <>
      <Section title="DateSelector">
        <Specimen label="Selector horizontal de fechas">
          <DateSelector
            dates={MOCK_DS_DATES}
            selected={selectedDate}
            onSelect={setSelectedDate}
          />
        </Specimen>
      </Section>

      <Section title="NewsCardCompact">
        <NewsCardCompact
          icon="ball-football"
          title="Torneo de Verano 2026"
          subtitle="Hace 2h - SoccerMatch"
        />
      </Section>

      <Section title="NewsSection">
        <NewsSection title="Noticias" items={MOCK_DS_NEWS} />
      </Section>

      <Section title="MatchSection">
        <MatchSection title="Partidos de hoy" matches={MOCK_DS_MATCHES} />
      </Section>
    </>
  );
}

/* ======================================================= Componentes Listas == */

function ListsComponentsTab() {
  const [pushNotif, setPushNotif] = useState(true);
  const [emailNotif, setEmailNotif] = useState(false);

  return (
    <>
      <Section title="ProfileSummaryCard">
        <ProfileSummaryCard name="Pamela Salas" role="Jugador" />
      </Section>

      <Section title="SettingsSection & SettingsItem">
        <SettingsSection title="Cuenta">
          <SettingsItem icon="user" title="Editar perfil" />
          <SettingsItem icon="trophy" title="Administrar plan" />
          <SettingsItem icon="lock" title="Privacidad y seguridad" />
          <SettingsItem icon="star" title="Favoritos" showDivider={false} />
        </SettingsSection>
      </Section>

      <Section title="ToggleItem">
        <SettingsSection title="Notificaciones">
          <ToggleItem
            icon="bell"
            title="Notificaciones push"
            value={pushNotif}
            onChange={setPushNotif}
          />
          <ToggleItem
            icon="info-circle"
            title="Resúmenes por correo"
            value={emailNotif}
            onChange={setEmailNotif}
            showDivider={false}
          />
        </SettingsSection>
      </Section>

      <Section title="DangerAction">
        <DangerAction label="Cerrar sesión" />
      </Section>
    </>
  );
}

/* ======================================================= Componentes Perfil == */

const MOCK_DS_STATS = [
  { value: 'PRO', label: 'Nivel', icon: 'star' as const },
  { prefix: '#', value: '13', label: 'Ranking', icon: 'trophy' as const },
  { value: '13', label: 'Goles', icon: 'ball-football' as const },
  { value: '23', label: 'Partidos', icon: 'chart-bar' as const },
];

function ProfileComponentsTab() {
  return (
    <>
      <Section title="PlayerProfileHeader">
        <PlayerProfileHeader
          name="Gabriel Salazar"
          position="Delantero · DC"
          friends={124}
        />
      </Section>

      <Section title="PerformanceChartCard">
        <PerformanceChartCard title="Evolución" year={2025} month="Enero" />
      </Section>

      <Section title="StatCard & StatsGrid">
        <StatsGrid stats={MOCK_DS_STATS} />
      </Section>

      <Section title="ProfileClubCard (Mi clan & Mi equipo)">
        <Specimen label="Mi clan (Borde dorado)">
          <ProfileClubCard
            title="Los Galácticos"
            subtitle="ID: #CLN88 · 26 miembros"
            ranking="#15"
            borderAccent="gold"
          />
        </Specimen>
        <Specimen label="Mi equipo (Borde azul)">
          <ProfileClubCard
            title="Colo Colo"
            subtitle="Primera División · Liga Primera"
            ranking="#14"
            borderAccent="blue"
          />
        </Specimen>
      </Section>
    </>
  );
}

/* ======================================================== Componentes Match == */

const MOCK_DS_RECRUITING_MATCH = {
  id: 'ds_m1',
  subtitle: 'Fútbol 5 · Partido abierto',
  time: 'Hoy 20:00',
  location: 'Cancha Maipú',
  playersSlots: '7/10 jugadores',
  variant: 'recruiting' as const,
};

const MOCK_DS_ROSTER = [
  { id: '1', name: 'Diego Fuentes', position: 'Delantero', status: 'confirmed' as const },
  { id: '2', name: 'Javier Reyes', position: 'Arquero', status: 'invited' as const },
  { id: '3', name: 'Tomás Vera', position: 'Delantero', status: 'pending' as const },
];

const MOCK_DS_TIMELINE = [
  { id: 't1', minute: "12'", description: 'Gol — D. Fuentes (LT)', emoji: '⚽' },
  { id: 't2', minute: "31'", description: 'Amarilla — M. Soto (LT)', emoji: '🟨' },
];

function MatchComponentsTab() {
  const [avail, setAvail] = useState(true);
  const [matchType, setMatchType] = useState<'open' | 'versus'>('open');
  const [sportMode, setSportMode] = useState('Fútbol 5');
  const [mmEnabled, setMmEnabled] = useState(true);

  return (
    <>
      {/* 1. DISCOVERY */}
      <Section title="1. Match Discovery">
        <Specimen label="AvailabilityCard">
          <AvailabilityCard available={avail} onToggle={setAvail} />
        </Specimen>
        <Specimen label="MatchStatusBadge">
          <Wrap>
            <MatchStatusBadge status="live" />
            <MatchStatusBadge status="finished" />
            <MatchStatusBadge status="upcoming" />
            <MatchStatusBadge status="recruiting" />
          </Wrap>
        </Specimen>
        <Specimen label="MatchTeamRow">
          <MatchTeamRow team="Los Tigres FC" score={2} />
        </Specimen>
        <Specimen label="MatchCard (Variante Recruiting)">
          <MatchCard data={MOCK_DS_RECRUITING_MATCH} />
        </Specimen>
      </Section>

      {/* 2. CREATION */}
      <Section title="2. Match Creation">
        <Specimen label="MatchTypeSelector">
          <MatchTypeSelector value={matchType} onChange={setMatchType} />
        </Specimen>
        <Specimen label="SportModeSelector">
          <SportModeSelector selected={sportMode} onSelect={setSportMode} />
        </Specimen>
        <Specimen label="MatchSettingRow">
          <MatchSettingRow icon="calendar" title="Fecha y hora" value="Sáb 14, 20:00" />
        </Specimen>
        <Specimen label="MatchmakingCard">
          <MatchmakingCard enabled={mmEnabled} onToggle={setMmEnabled} />
        </Specimen>
      </Section>

      {/* 3. LOBBY */}
      <Section title="3. Match Lobby">
        <Specimen label="MatchLobbyHeader">
          <MatchLobbyHeader
            homeTeam="Los Tigres"
            awayTeam="Defensa FC"
            dateTimeText="Sábado 14 jun · 20:00"
            venueText="Cancha Maipú · Fútbol 5"
          />
        </Specimen>
        <Specimen label="PlayerRosterList">
          <PlayerRosterList players={MOCK_DS_ROSTER} confirmedCount={1} totalCount={10} />
        </Specimen>
        <Specimen label="LobbyFooterActions">
          <LobbyFooterActions onStartMatch={() => {}} onInvite={() => {}} />
        </Specimen>
      </Section>

      {/* 4. LIVE */}
      <Section title="4. Live Match">
        <Specimen label="LiveScoreboard">
          <LiveScoreboard homeTeam="Los Tigres" awayTeam="Defensa FC" scoreHome={2} scoreAway={1} />
        </Specimen>
        <Specimen label="LiveActionBar">
          <LiveActionBar onGoal={() => {}} onAssist={() => {}} onCard={() => {}} onFoul={() => {}} />
        </Specimen>
        <Specimen label="MatchTimeline">
          <MatchTimeline events={MOCK_DS_TIMELINE} />
        </Specimen>
      </Section>

      {/* 5. RESULTS */}
      <Section title="5. Match Results">
        <Specimen label="ResultScoreCard">
          <ResultScoreCard homeTeam="Los Tigres" awayTeam="Defensa FC" scoreHome={2} scoreAway={1} />
        </Specimen>
        <Specimen label="GoalScorerCard">
          <GoalScorerCard playerName="Juan Martín Lucero" goalsCount={2} />
        </Specimen>
        <Specimen label="RewardCard">
          <RewardCard emoji="⭐" title="Experiencia ganada" valueText="+120 XP" />
        </Specimen>
        <Specimen label="MVPCard">
          <MVPCard playerName="Diego Fuentes" statsSummary="2 goles · 1 asistencia" />
        </Specimen>
      </Section>
    </>
  );
}

/* ================================================== Componentes Membership == */

const MOCK_DS_PLANS = [
  { id: 'player', icon: 'ball-football' as const, title: 'Jugador', description: 'Juega, crea partidos y sube de nivel', badge: 'POPULAR' },
  { id: 'coach', icon: 'whistle' as const, title: 'Entrenador', description: 'Dirige tu equipo y entrenamientos' },
  { id: 'venue', icon: 'grid' as const, title: 'Sede', description: 'Publica canchas y recibe reservas' },
  { id: 'org', icon: 'trophy' as const, title: 'Organización', description: 'Crea torneos y valida resultados' },
];

function MembershipComponentsTab() {
  const [selectedPlan, setSelectedPlan] = useState('player');

  return (
    <>
      <Section title="GuestBanner">
        <GuestBanner />
      </Section>

      <Section title="MembershipCard & MembershipList">
        <MembershipList plans={MOCK_DS_PLANS} selectedId={selectedPlan} onSelect={setSelectedPlan} />
      </Section>

      <Section title="FeatureLockCard">
        <FeatureLockCard
          description="Regístrate con un plan para crear partidos, unirte y formar tu equipo."
          onJoin={() => {}}
        />
      </Section>
    </>
  );
}

/* ================================================================ Styles = */

const styles = StyleSheet.create({
  root: { flex: 1 },
  // velo oscuro (~58% negro) sobre el FondoHero global para dar contraste
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.58)' },
  flex: { flex: 1 },
  header: { gap: 2, marginBottom: theme.spacing[3] },
  segment: { marginBottom: theme.spacing[4] },
  scrollContent: { paddingBottom: theme.spacing[16] },

  section: { marginBottom: theme.spacing[8] },
  sectionTitle: { marginBottom: theme.spacing[3] },
  sectionBody: { gap: theme.spacing[3] },

  specimen: { gap: theme.spacing[2] },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3], alignItems: 'center' },

  // colores
  colorGroup: { gap: theme.spacing[2] },
  colorGroupTitle: { textTransform: 'capitalize' },
  swatch: { width: 96, gap: 2 },
  swatchBox: {
    width: '100%',
    height: 48,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border.subtle,
    marginBottom: 4,
  },

  // spacing
  spacingRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  spacingLabel: { width: 72 },
  spacingBar: { height: 12, borderRadius: 4, backgroundColor: theme.colors.brand.primary },

  // radius
  radiusBox: {
    width: 56,
    height: 56,
    backgroundColor: theme.colors.bg.surfaceRaised,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
  },

  // íconos
  iconCell: { width: 72, alignItems: 'center', gap: theme.spacing[2] },
  iconLabel: { textAlign: 'center', width: '100%' },

  // componentes
  cardDemo: { minWidth: 96, alignItems: 'center' },

  // composites
  gap: { height: theme.spacing[2] },
  center: { alignItems: 'center' },

  // marca
  fondoPreview: {
    width: 220,
    aspectRatio: 393 / 852, // proporción real del asset radial-hero (≈ prototipo 390×844)
    alignSelf: 'center',
    borderRadius: theme.radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.border.default,
    backgroundColor: theme.colors.bg.canvas,
  },
  fondoImg: { width: '100%', height: '100%' },
  logosRow: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  logoCard: {
    flexGrow: 1,
    minWidth: 140,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[3],
    paddingVertical: theme.spacing[5],
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
    backgroundColor: theme.colors.bg.surface,
  },
});
