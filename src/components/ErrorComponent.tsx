import { observer } from 'mobx-react-lite'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type Props = { error: string; onPress: () => void }

export const ErrorComponent = observer<Props>(({ error, onPress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.errorMessage}>Ошибка: {error}</Text>
      <TouchableOpacity onPress={onPress} style={styles.button}>
        <Text style={styles.buttonText}>Повторить</Text>
      </TouchableOpacity>
    </View>
  )
})

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  errorMessage: { textAlign: 'center', marginBottom: 12 },
  button: { padding: 12, backgroundColor: '#111', borderRadius: 8 },
  buttonText: { color: '#fff' },
})
