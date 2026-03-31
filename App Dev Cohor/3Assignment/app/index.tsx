import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React from 'react'
import Header from '@/components/ui/Header'


export default function index() {
  return (
    <ScrollView style={styles.container}>
            <Header />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container:{

    },
    title:{

    }
})