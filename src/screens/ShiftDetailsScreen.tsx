import React, { useMemo } from 'react'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '@navigation/RootNavigator'
import { shiftStore } from '@model/ShiftStore'

type Props = NativeStackScreenProps<RootStackParamList, 'ShiftDetail'>

export const ShiftDetailsScreen = observer<Props>(({ route }) => {
  const { id } = route.params
  const shift = useMemo(() => shiftStore.shifts.find(s => s.id === id), [id])

  if (!shift) {
    return (
      <View style={styles.emptyContainer}>
        <Text>Смена не найдена в локальном списке.</Text>
      </View>
    )
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {shift.logo ? (
        <Image source={{ uri: shift.logo }} style={styles.logo} resizeMode="contain" />
      ) : (
        <View style={[styles.logo, styles.logoPlaceholder]} />
      )}
      <Text style={styles.company}>{shift.companyName}</Text>
      <Text style={styles.address}>{shift.address}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Когда: </Text>
        <Text>
          {shift.dateStartByCity} · {shift.timeStartByCity}–{shift.timeEndByCity}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Выплата: </Text>
        <Text style={styles.price}>{shift.priceWorker.toLocaleString('ru-RU')} ₽</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Набор: </Text>
        <Text>
          {shift.currentWorkers}/{shift.planWorkers}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Оценка клиента: </Text>
        <Text>
          ⭐️ {shift.customerRating} ({shift.customerFeedbacksCount})
        </Text>
      </View>
    </ScrollView>
  )
})

const styles = StyleSheet.create({
  container: { padding: 16 },
  logo: { width: '100%', height: 120, backgroundColor: '#f2f2f2', borderRadius: 12 },
  logoPlaceholder: { backgroundColor: '#eee' },
  company: { fontSize: 20, fontWeight: '700', marginTop: 12 },
  address: { color: '#666', marginTop: 4, marginBottom: 12 },
  row: { flexDirection: 'row', marginVertical: 6, alignItems: 'baseline' },
  label: { color: '#555', width: 120 },
  price: { fontWeight: '700' },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
})
