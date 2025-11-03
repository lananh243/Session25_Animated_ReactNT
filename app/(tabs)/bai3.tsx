import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";

export default function Bai3() {
  // Tạo Animated.Value khởi tạo là 0
  const rotateValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateValue, {
        toValue: 1, 
        duration: 1500,
        useNativeDriver: true, 
      })
    ).start();
  }, [rotateValue]);

  // Dùng interpolate để chuyển đổi giá trị 0 → 1 thành góc xoay 0deg → 360deg
  const rotateInterpolate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ rotate: rotateInterpolate }] }}>
        <AntDesign name="loading" size={60} color="blue" />
      </Animated.View>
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
