import React from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { theme } from '@/theme';

export type EvolucionPoint = { value: number; label?: string };

export function LineChartEvolucion({ data }: { data: EvolucionPoint[] }) {
  return (
    <View>
      <LineChart
        data={data}
        curved
        color={theme.colors.brand.primary}
        thickness={2.3}
        startFillColor={theme.colors.brand.primary}
        endFillColor={theme.colors.brand.primary}
        startOpacity={0.4}
        endOpacity={0}
        areaChart
        hideDataPoints={false}
        dataPointsColor="#FFFFFF"
        dataPointsRadius={3}
        maxValue={10}
        noOfSections={4}
        yAxisTextStyle={{ color: '#FFFFFF80', fontFamily: theme.fonts.medium, fontSize: 12 }}
        rulesColor="rgba(255,255,255,0.06)"
        rulesThickness={1}
        yAxisThickness={0}
        xAxisThickness={0}
        xAxisLabelTextStyle={{ color: '#FFFFFF80', fontFamily: theme.fonts.medium, fontSize: 12 }}
      />
    </View>
  );
}
export default LineChartEvolucion;
