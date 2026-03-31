import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Image } from "expo-image";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { COLORS } from "@/constants/color";
const Header = () => {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <Image
          style={styles.image}
          source={require('../../assets/images/profilePic.jpeg')}
          contentFit="cover"
          transition={1000}
        />
        <Text style={styles.hello}>Header</Text>
        <Text style={styles.name}>Header</Text>
      </View>
      <View style={styles.rightContainer}>
        <FontAwesome name="bell" size={24} color="black" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10, // spacing between image & text
  },

  rightContainer: {
    padding: 8,
  },
  image: {
  width: 45,
  height: 45,
  borderRadius: 22.5, // half of width/height → makes it circular
},
  name:{
    fontSize: 18,
    color:COLORS.gray,
  },

  hello: {
    fontSize: 16,
    color: COLORS.gray,
  },
});

export default Header;
