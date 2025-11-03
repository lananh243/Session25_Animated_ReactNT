import React, { useRef } from "react";
import { View, Animated, Pressable, StyleSheet, Text } from "react-native";

export default function App() {
  // Animated value cho scale
  const scale = useRef(new Animated.Value(1)).current;

  // Khi nhấn giữ
  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.9, // thu nhỏ
      useNativeDriver: true,
      friction: 5,  // giảm ma sát -> bounce mạnh hơn
      tension: 100, // tăng độ căng -> phản hồi nhanh hơn
    }).start();
  };

  // Khi thả tay
  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1, // trở về kích thước ban đầu
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View style={[styles.circle, { transform: [{ scale }] }]}>
          <Text style={styles.text}>Nhấn giữ!</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#1E90FF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
  },
});
