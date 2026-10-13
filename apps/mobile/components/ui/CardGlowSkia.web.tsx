/**
 * CardGlowSkia — halo dorado con Skia (GPU).
 *
 * Solo se carga en web a través de WithSkiaWeb (import lazy), por eso
 * puede usar la API completa de Skia sin afectar a tests ni a nativo.
 * El pulso de opacidad lo da el Animated.View externo (Reanimated).
 */

import {
  Canvas, Circle, RadialGradient, SweepGradient, BlurMask, vec,
} from '@shopify/react-native-skia';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { useColors } from '../../lib/useTheme';

interface Props {
  size?: number;
}

/** '#rrggbb' + alfa → 'rgba(r,g,b,a)' para los gradientes Skia */
const hexA = (hex: string, a: number) =>
  `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;

export default function CardGlowSkia({ size = 340 }: Props) {
  const tc = useColors();
  const opacity = useSharedValue(0.5);
  opacity.value = withRepeat(
    withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.quad) }),
    -1,
    true,
  );
  const pulse = useAnimatedStyle(() => ({ opacity: opacity.value }));

  const c = vec(size / 2, size / 2);

  return (
    <Animated.View style={[{ width: size, height: size }, pulse]}>
      <Canvas style={{ width: size, height: size }}>
        {/* Anillo dorado con gradiente cónico */}
        <Circle cx={c.x} cy={c.y} r={size * 0.44}>
          <SweepGradient
            c={c}
            colors={['transparent', tc.accent, '#ffe98a', 'transparent']}
          />
          <BlurMask blur={10} style="normal" />
        </Circle>
        {/* Resplandor radial central */}
        <Circle cx={c.x} cy={c.y} r={size * 0.46}>
          <RadialGradient
            c={c}
            r={size * 0.46}
            colors={[hexA(tc.accent, 0.4), hexA(tc.accent, 0.12), 'transparent']}
          />
        </Circle>
      </Canvas>
    </Animated.View>
  );
}
