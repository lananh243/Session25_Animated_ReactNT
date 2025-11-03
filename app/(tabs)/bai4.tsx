import React, { useRef } from "react";
import { Animated, Button, StyleSheet, View } from "react-native";

export default function Bai4() {
  const progress = useRef(new Animated.Value(0)).current;

  const startProgress = () => {
    progress.setValue(0);

    Animated.timing(progress, {
      toValue: 100, // giá trị đích
      duration: 3000, // 3 giây
      useNativeDriver: false, 
    }).start();
  };

  const widthInterpolate = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <Animated.View
          style={[styles.progressBar, { width: widthInterpolate }]}
        />
      </View>

      <Button title="Start Progress" onPress={startProgress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  progressContainer: {
    width: "90%",
    height: 20,
    backgroundColor: "#ccc",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 20,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "green",
    borderRadius: 10,
  },
});
