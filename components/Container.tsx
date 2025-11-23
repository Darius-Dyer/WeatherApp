import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

const Test = () => {
  const opacity = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[{ width: 100, height: 100, backgroundColor: 'red' }, animatedStyle]}
      onLayout={() => {
        opacity.value = withTiming(1, { duration: 1000 });
      }}
    />
  );
};

export default Test;
