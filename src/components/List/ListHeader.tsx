import { observer } from 'mobx-react-lite'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

type Props = { coords: { latitude: number; longitude: number } }

export const ListHeader = observer<Props>(({ coords }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Ваши координаты: {coords.latitude.toFixed(5)}, {coords.longitude.toFixed(5)}
      </Text>
    </View>
  )
})

const styles = StyleSheet.create({ container: { padding: 12 }, text: { color: '#666' } })
