import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button } from '@react-navigation/elements'


const AboutScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text>AboutScreen</Text>
      <Button onPressIn={()=> navigation.goBack()}
      >Go back to Home</Button>
      {/* <Button onPressIn={()=> navigation.push("About")}
      >Go back to Home</Button> */}
    </View>
  )
}

export default AboutScreen

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    gap:10
  }
})