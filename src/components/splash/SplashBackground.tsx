import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { SvgXml } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const RADIAL_HERO_XML = `<svg width="393" height="852" viewBox="0 0 393 852" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_946_128)">
<rect width="393" height="852" fill="#1A1D1C"/>
<g filter="url(#filter0_f_946_128)">
<ellipse cx="352.5" cy="396.5" rx="176.5" ry="144.5" fill="url(#paint0_linear_946_128)"/>
<path d="M352.5 252.5C449.8 252.5 528.5 317.06 528.5 396.5C528.5 475.94 449.8 540.5 352.5 540.5C255.2 540.5 176.5 475.94 176.5 396.5C176.5 317.06 255.2 252.5 352.5 252.5Z" stroke="#1A1D1C"/>
</g>
<g filter="url(#filter1_f_946_128)">
<path d="M-270 352C-31.5879 370.827 99.9252 419.986 326 397.773V447H-198.457L-270 352Z" fill="#00FF85"/>
<path d="M-268.933 352.587C-150.277 362.017 -58.1259 378.939 32.5615 390.772C123.376 402.623 212.671 409.359 325.5 398.323V446.5H-198.208L-268.933 352.587Z" stroke="#1A1D1C"/>
</g>
</g>
<defs>
<filter id="filter0_f_946_128" x="-24" y="52" width="753" height="689" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_946_128"/>
</filter>
<filter id="filter1_f_946_128" x="-470" y="152" width="996" height="495" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_946_128"/>
</filter>
<linearGradient id="paint0_linear_946_128" x1="249.245" y1="252" x2="406.111" y2="508.171" gradientUnits="userSpaceOnUse">
<stop stop-color="#C2FFE2"/>
<stop offset="0.177885" stop-color="#00B15C"/>
<stop offset="1" stop-color="#00F881"/>
</linearGradient>
<clipPath id="clip0_946_128">
<rect width="393" height="852" fill="white"/>
</clipPath>
</defs>
</svg>`;

/**
 * SplashBackground (Capa 1)
 * -------------------------------------------------------------------------
 * Renderiza exclusivamente radial-hero.svg.
 * Debe ocupar toda la pantalla y permanecer completamente estático (sin animación).
 */
export function SplashBackground() {
  return (
    <View style={styles.container} pointerEvents="none">
      <SvgXml
        xml={RADIAL_HERO_XML}
        width={SCREEN_WIDTH}
        height={SCREEN_HEIGHT}
        preserveAspectRatio="xMidYMid slice"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#1A1D1C',
  },
});

export default SplashBackground;
