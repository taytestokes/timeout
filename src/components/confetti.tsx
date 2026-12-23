import { useEffect, useState } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";

const PIECE_COUNT = 70;
const DURATION_S = 2.6;
const GRAVITY = 1500; // px per second²
const COLORS = [
  "#f43f5e",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
];

type Piece = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  delay: number;
  spin: number;
  flip: number;
  width: number;
  height: number;
  color: string;
};

function createPieces(width: number, height: number): Piece[] {
  return Array.from({ length: PIECE_COUNT }, (_, id) => {
    const fromLeft = id % 2 === 0;
    const angle = ((62 + Math.random() * 22) * Math.PI) / 180;
    const speed = 1100 + Math.random() * 700;

    return {
      id,
      x: fromLeft ? 0 : width,
      y: height,
      vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
      vy: -Math.sin(angle) * speed,
      delay: Math.random() * 0.2,
      spin: (Math.random() - 0.5) * 900,
      flip: 360 + Math.random() * 720,
      width: 6 + Math.random() * 6,
      height: 10 + Math.random() * 8,
      color: COLORS[id % COLORS.length],
    };
  });
}

function ConfettiPiece({
  piece,
  progress,
}: {
  piece: Piece;
  progress: SharedValue<number>;
}) {
  const animatedStyle = useAnimatedStyle(() => {
    const t = Math.max(0, progress.get() * DURATION_S - piece.delay);

    return {
      opacity: interpolate(
        progress.get(),
        [0.75, 1],
        [1, 0],
        Extrapolation.CLAMP,
      ),
      transform: [
        { perspective: 600 },
        { translateX: piece.vx * t },
        { translateY: piece.vy * t + 0.5 * GRAVITY * t * t },
        { rotate: `${piece.spin * t}deg` },
        { rotateX: `${piece.flip * t}deg` },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: piece.x,
          top: piece.y,
          width: piece.width,
          height: piece.height,
          borderRadius: 2,
          backgroundColor: piece.color,
        },
        animatedStyle,
      ]}
    />
  );
}

export function Confetti() {
  const { width, height } = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const [pieces] = useState(() => createPieces(width, height));
  const progress = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    progress.set(
      withTiming(1, { duration: DURATION_S * 1000, easing: Easing.linear }),
    );
  }, [progress, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <View style={styles.container}>
      {pieces.map((piece) => (
        <ConfettiPiece key={piece.id} piece={piece} progress={progress} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
  },
});
