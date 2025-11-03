import React, { useRef, useState } from "react";
import { Animated, Button, StyleSheet, View } from "react-native";

export default function Bai2() {
  // Tạo Animated.Value điều khiển độ rộng
  const width = useRef(new Animated.Value(100)).current;

  // State để kiểm tra trạng thái hiện tại
  const [expanded, setExpanded] = useState(false);

  // Hàm xử lý khi nhấn nút
  const toggleWidth = () => {
    Animated.timing(width, {
      toValue: expanded ? 100 : 250, // đổi giữa 100 và 250
      duration: 1000, // thời gian 1 giây
      useNativeDriver: false, 
    }).start();

    setExpanded(!expanded);
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, { width }]} />
      <Button title="Toggle Width" onPress={toggleWidth} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    height: 100,
    backgroundColor: "blue",
    marginBottom: 20,
  },
});
