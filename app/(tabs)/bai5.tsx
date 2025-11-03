import React, { useRef } from "react";
import { View, Text, TouchableOpacity, Animated, StyleSheet } from "react-native";

export default function App() {
  // 2 Animated.Value: một cho modal, một cho overlay
  const translateY = useRef(new Animated.Value(300)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;

  // Hàm mở modal
  const openModal = () => {
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0, // trượt modal lên
        useNativeDriver: true,
      }),
      Animated.timing(overlayOpacity, {
        toValue: 1, // fadeIn overlay
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Hàm đóng modal
  const closeModal = () => {
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 300, // trượt xuống
        useNativeDriver: true,
      }),
      Animated.timing(overlayOpacity, {
        toValue: 0, // fadeOut overlay
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      {/* Nút mở modal */}
      <TouchableOpacity style={styles.openBtn} onPress={openModal}>
        <Text style={styles.btnText}>Open Modal</Text>
      </TouchableOpacity>

      {/* Overlay mờ */}
      <Animated.View
        pointerEvents="none" // để không chặn thao tác khi ẩn
        style={[
          styles.overlay,
          { opacity: overlayOpacity },
        ]}
      />

      {/* Modal */}
      <Animated.View
        style={[
          styles.modal,
          { transform: [{ translateY }] },
        ]}
      >
        <Text style={styles.modalText}>Đây là nội dung Modal!</Text>

        <TouchableOpacity style={styles.closeBtn} onPress={closeModal}>
          <Text style={styles.btnText}>Close Modal</Text>
        </TouchableOpacity>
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
  openBtn: {
    backgroundColor: "#1E90FF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modal: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 300,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: -3 },
  },
  modalText: {
    fontSize: 18,
    marginBottom: 20,
  },
  closeBtn: {
    backgroundColor: "#FF6347",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
});
