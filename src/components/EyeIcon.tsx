import React from 'react';
import { View, StyleSheet } from 'react-native';

interface Props {
  visible: boolean;
  color?: string;
}

export default function EyeIcon({ visible, color = '#6b7280' }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.eye, { borderColor: color }]}>
        <View style={[styles.pupil, { backgroundColor: color }]} />
      </View>
      {!visible && (
        <View
          style={[
            styles.slash,
            { backgroundColor: color },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eye: {
    width: 20,
    height: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pupil: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  slash: {
    position: 'absolute',
    width: 24,
    height: 1.5,
    borderRadius: 1,
    transform: [{ rotate: '-40deg' }],
  },
});
