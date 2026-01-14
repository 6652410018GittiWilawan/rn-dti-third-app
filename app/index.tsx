import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.mainContainer}>
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          color: "#774914",
          textDecorationLine: "underline",
        }}
      >
        Welcome to Thailand
      </Text>
      <Text style={{ fontSize: 30 }}>Welcome to Agathar</Text>
      <Text style={[{ fontSize: 30} ,styles.txtWel]}>Welcome to DTI</Text>
      <Link href={"/signin"} style={{
        backgroundColor:"#4d1f04",
        paddingHorizontal:40,
        paddingVertical:20,
        borderRadius:10,
      }}>
        Open Sign in
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  txtWel: { color: "#d3b530", textDecorationLine: "underline" },
  mainContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  wth: { fontSize: 30, fontWeight: "bold", color: "#5f3d0b" },
});
