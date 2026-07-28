import React from 'react';
import { View, Text } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import { theme } from '@/theme';

export function DonutRendimiento({ value }: { value: number }) {
  const rest = Math.max(0, 100 - value);
  return (
    <PieChart
      donut
      radius={95}
      innerRadius={69}
      initialAngle={-Math.PI / 2}
      data={[
        { value, color: 'rgba(7,187,101,0.6)' }, // brand @60%
        { value: rest, color: 'rgba(67,67,67,0.2)' }, // track (raw)
      ]}
      centerLabelComponent={() => (
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontFamily: theme.fonts.semibold, fontSize: 50, color: '#FFFFFF' }}>{value}%</Text>
          <Text style={{ fontFamily: theme.fonts.semibold, fontSize: 12, color: '#FFFFFF' }}>Rendimiento</Text>
        </View>
      )}
    />
  );
}
export default DonutRendimiento;
