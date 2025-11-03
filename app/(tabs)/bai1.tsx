import React, { useRef } from "react";
import { Animated, Pressable, StyleSheet, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";

export default function Bai1() {
  // Tạo Animated.Value khởi tạo là 1
  const scale = useRef(new Animated.Value(1)).current;

  // Hàm xử lý khi nhấn
  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.3, // phóng to
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1, // thu nhỏ lại
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={handlePress}>
        {/* Animated.View bao quanh icon */}
        <Animated.View style={{ transform: [{ scale }] }}>
          <AntDesign name="heart" size={60} color="red" />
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
});
