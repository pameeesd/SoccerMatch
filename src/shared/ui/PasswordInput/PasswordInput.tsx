import React, { useState } from 'react';
import { Pressable } from 'react-native';
import { Input } from '@/components/ui/Input';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

type Props = React.ComponentProps<typeof Input>;

/**
 * PasswordInput — Input especializado para contraseña con toggle de visibilidad (ojo mostrar/ocultar).
 */
export function PasswordInput(props: Props) {
  const [visible, setVisible] = useState(false);

  const toggleVisibility = () => {
    setVisible((prev) => !prev);
  };

  return (
    <Input
      {...props}
      secureTextEntry={!visible}
      trailing={
        <Pressable onPress={toggleVisibility} accessibilityRole="button" accessibilityLabel="Alternar visibilidad de contraseña">
          <Icon
            name={visible ? 'eye-off' : 'eye'}
            size={20}
            color={theme.colors.text.secondary}
          />
        </Pressable>
      }
    />
  );
}

export default PasswordInput;
