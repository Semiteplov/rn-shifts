import React, { memo } from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import type { Shift } from '@dto/Shift'
import { observer } from 'mobx-react-lite'

type Props = { item: Shift }

const ShiftListItemComponent = ({ item }: Props) => {
  const slots = `${item.currentWorkers}/${item.planWorkers}`

  return (
    <View style={styles.card}>
      {item.logo ? (
        <Image source={{ uri: item.logo }} style={styles.logo} resizeMode="contain" />
      ) : (
        <View style={[styles.logo, styles.logoPlaceholder]} />
      )}
      <View style={styles.content}>
        <Text style={styles.company} numberOfLines={1}>
          {item.companyName}
        </Text>
        <Text style={styles.address} numberOfLines={1}>
          {item.address}
        </Text>
        <View style={styles.row}>
          <Text style={styles.time}>
            {item.dateStartByCity} · {item.timeStartByCity}–{item.timeEndByCity}
          </Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.price}>{item.priceWorker.toLocaleString('ru-RU')} ₽</Text>
          <Text style={styles.meta}>
            слоты: {slots} · ⭐️ {item.customerRating} ({item.customerFeedbacksCount})
          </Text>
        </View>
      </View>
    </View>
  )
}

export const ShiftListItem = memo(observer(ShiftListItemComponent))

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    marginHorizontal: 12,
    marginVertical: 6,
  },
  logo: { width: 56, height: 56, borderRadius: 8, backgroundColor: '#f2f2f2' },
  logoPlaceholder: { backgroundColor: '#eee' },
  content: { flex: 1, marginLeft: 12 },
  company: { fontWeight: '600', fontSize: 16 },
  type: { color: '#333', marginTop: 2 },
  address: { color: '#666', marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  time: { color: '#444' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: { fontWeight: '700', fontSize: 16 },
  meta: { color: '#666' },
})
