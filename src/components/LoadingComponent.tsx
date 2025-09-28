import { observer } from 'mobx-react-lite'
import React from 'react'
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'

export const LoadingComponent = observer(() => (
  <View style={styles.container}>
    <ActivityIndicator size="large" />
    <Text style={styles.text}>Загружаем смены рядом…</Text>
  </View>
))

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { marginTop: 12 },
})
