import { Image } from "expo-image";
import { Link } from "expo-router";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function signin() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Image
          source={require("../assets/images/login.png")}
          style={{ width: 150, height: 150, marginTop: 100, marginBottom: 50 }}
        />
        <Text style={{ fontSize: 25 }}>Sign in</Text>
        <TextInput
          placeholder="Username"
          style={{
            height: 50,
            borderWidth: 1,
            width: 300,
            marginTop: 20,
            borderRadius: 10,
            padding: 10,
          }}
        />
        <TextInput
          placeholder="Password"
          secureTextEntry={true}
          style={{
            height: 50,
            borderWidth: 1,
            width: 300,
            marginTop: 20,
            borderRadius: 10,
            padding: 10,
          }}
        />
        <TouchableOpacity
          style={{
            backgroundColor: "#0d5729",
            paddingHorizontal: 120,
            paddingVertical: 20,
            borderRadius: 10,
            marginTop: 10,
          }}
        >
          <text style={{ color: "#ffffff" }}>SIGN IN</text>
        </TouchableOpacity>

        <Link href="/signup" style={{ color: "#ff0000", marginTop: 20 }}>
          Do not have account,Signup
        </Link>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
  },
});
