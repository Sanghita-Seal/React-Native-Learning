import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button } from '@react-navigation/elements'

const DetailsScreen = ({route, navigation}:any) => {
  return (
    
    <View style={styles.container}>
      <Text>ID: {route.params.id}</Text>
       <Button onPressIn={()=> navigation.goBack()}
            >Go back to Home</Button>
    </View>
  )
}

export default DetailsScreen

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    gap:10
  }
})