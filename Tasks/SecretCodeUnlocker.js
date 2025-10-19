import React, { useState } from "react";
import { Button, Text, TextInput, View, Alert, ScrollView } from "react-native";

const SecretCodeUnlocker = () => {
  const [code, setCode] = useState("");
  const [count, setCount] = useState("");


  let Code = '4201';

  let Check = () => {
    if (count > 3) {
      Alert.alert("No More Attempts");
    }
    else if (code === Code) {

      Alert.alert("Code Matched! Device Unlocked");

    }
    else {
      setCount(Number(count) + 1);
      Alert.alert("Incorrect Code! Try Again");
    }
  }
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: 'white' }}>
      <View style={{ padding: 20, backgroundColor: 'white' }}>
        <Text style={{ textAlign: 'center', fontSize: 30, fontWeight: 'bold' }}> Secret Code Unlocker </Text>

      </View>
      <View>
        <Text style={{ fontSize: 20 }}>Enter 4 Digit Code</Text>
      </View>
      <View>
        <TextInput placeholder="Enter Your Code"
          style={{ borderWidth: 2, color: "black", padding: 5 }}
          placeholderTextColor={"grey"}
          onChangeText={setCode}
        />
      </View>
      <View style={{ margin: 10 }}>
        <Button title="Unlock" onPress={Check} />
      </View>
      <View>
        <Text style={{ textAlign: "right", fontSize: 20, fontWeight: "bold", color: "red", }}>Attempts: {count}</Text>
      </View>
    </View>


  );

};
export default SecretCodeUnlocker;