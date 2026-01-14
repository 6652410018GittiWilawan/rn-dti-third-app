import { Text } from "@react-navigation/elements";
import { Image } from "expo-image";
import React from "react";
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

export default function signup() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={{ height: 50 }} />
        <Image
          source={require("../assets/images/login.png")}
          style={{ width: 150, height: 150, marginTop: 100, marginBottom: 50 }}
        />
        <TextInput placeholder="Fullname" style={styles.txtInput} />
        <TextInput placeholder="Email" style={styles.txtInput} />
        <TextInput placeholder="Username" style={styles.txtInput} />
        <TextInput
          placeholder="Password"
          secureTextEntry={true}
          style={styles.txtInput}
        />
        <View style={[{marginTop: 20}, styles.signContainer]}>
          <TouchableOpacity>
            <Text>Sign Up</Text>
          </TouchableOpacity>
          <view style={{width:20}}/>
        <TouchableOpacity>
          <Text>Clear</Text>
        </TouchableOpacity>
      </View>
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
  txtInput: {
    width: 300,
    height: 50,
    marginTop: 20,
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
  },
  signContainer:{
    flexDirection:"row",
  }
});
