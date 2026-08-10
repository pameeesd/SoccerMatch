import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, RadialGradient, Text as SvgText } from 'react-native-svg';
import { Card } from '@/components/ui/Card';
import { theme } from '@/theme';

export interface StreakFlameProps {
  streak?: number;
}

/**
 * StreakFlame — Llama de Racha Activa 1:1 con Figma.
 * Dibuja una llama 3D/vectorial con degradados cálidos (naranja/rojo/amarillo)
 * y el número de racha "1" en el centro en trazo vectorial grueso y legible.
 */
export function StreakFlame({ streak = 1 }: StreakFlameProps) {
  const size = 135;

  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.content}>
        <Svg width={size} height={size} style={styles.svg}>
          <Defs>
            <RadialGradient
              id="flameGlow"
              cx="50%"
              cy="50%"
              rx="50%"
              ry="50%"
              fx="50%"
              fy="50%"
            >
              <Stop offset="0%" stopColor="#FF6B00" stopOpacity="0.45" />
              <Stop offset="60%" stopColor="#FF4500" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#FF4500" stopOpacity="0" />
            </RadialGradient>

            <LinearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0">
              <Stop offset="0%" stopColor="#E63900" />
              <Stop offset="35%" stopColor="#FF6600" />
              <Stop offset="80%" stopColor="#FFC800" />
              <Stop offset="100%" stopColor="#FFEE88" />
            </LinearGradient>
          </Defs>

          {/* Aura de fondo */}
          <Path
            d="M 15,65 C 15,25 65,5 65,5 C 65,5 115,25 115,65 C 115,100 90,120 65,120 C 40,120 15,100 15,65 Z"
            fill="url(#flameGlow)"
          />

          {/* Llama Principal Vectorial */}
          <Path
            d="M 65,8 
               C 70,22 88,32 96,48 
               C 106,68 102,92 84,106 
               C 72,115 54,116 40,107 
               C 22,95 20,70 30,52 
               C 34,44 42,38 44,30 
               C 46,22 42,16 42,16 
               C 42,16 52,22 56,32 
               C 60,42 56,52 56,52 
               C 56,52 66,42 67,30 
               C 68,18 65,8 65,8 Z"
            fill="url(#flameGrad)"
          />

          {/* Numeral 1 en SVG vectorial extra grueso */}
          <SvgText
            x="67.5"
            y="94"
            fontSize="42"
            fontWeight="900"
            fill="#FFFFFF"
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            {streak}
          </SvgText>
        </Svg>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: theme.spacing[3],
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    width: 135,
    height: 135,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
  },
});

export default StreakFlame;
