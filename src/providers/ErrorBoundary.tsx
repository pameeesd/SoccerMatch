import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ErrorState } from '@/components/composite';
import { logger } from '@/lib/logger';

type Props = { children: React.ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(): State {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error('crash', error, info.componentStack);
  }
  reset = () => this.setState({ hasError: false });
  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.fill}>
          <ErrorState
            title="Algo salió mal"
            description="Ocurrió un error inesperado. Puedes reintentar."
            onRetry={this.reset}
          />
        </View>
      );
    }
    return this.props.children;
  }
}
const styles = StyleSheet.create({ fill: { flex: 1 } });
export default ErrorBoundary;
