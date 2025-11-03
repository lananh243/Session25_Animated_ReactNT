import React, { useRef } from "react";
import { View, Text, TouchableOpacity, Animated, StyleSheet } from "react-native";

export default function App() {
  // Animated.Value điều khiển vị trí trượt
  const translateY = useRef(new Animated.Value(-100)).current; 

  // Hàm hiển thị toast
  const showToast = () => {
    Animated.sequence([
      // Bước 1: Trượt xuống (hiện toast)
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }),
      // Bước 2: Chờ 2 giây
      Animated.delay(2000),
      // Bước 3: Trượt lên lại (ẩn toast)
      Animated.timing(translateY, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      {/* Nút Show Toast */}
      <TouchableOpacity style={styles.button} onPress={showToast}>
        <Text style={styles.buttonText}>Show Toast</Text>
      </TouchableOpacity>

      {/* Toast */}
      <Animated.View
        style={[
          styles.toast,
          {
            transform: [{ translateY }],
          },
        ]}
      >
        <Text style={styles.toastText}>Thao tác thành công!</Text>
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
  button: {
    backgroundColor: "#1E90FF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  toast: {
    position: "absolute",
    top: 40,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#333",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  toastText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "500",
  },
});
