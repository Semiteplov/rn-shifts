import React, { useCallback, useEffect, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  ListRenderItemInfo,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { observer } from 'mobx-react-lite'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { RootStackParamList } from '@navigation/RootNavigator'
import { getCurrentPosition } from '@services/LocationService'
import type { Shift } from '@dto/Shift'
import { shiftStore } from '@model/ShiftStore'
import { ShiftListItem } from '@components/List/ShiftListItem'
import { ErrorComponent } from '@components/ErrorComponent'
import { LoadingComponent } from '@components/LoadingComponent'
import { ListHeader } from '@components/List/ListHeader'

type Props = NativeStackScreenProps<RootStackParamList, 'Shifts'>

export const ShiftListScreen = observer<Props>(({ navigation }) => {
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null)

  const load = useCallback(async () => {
    try {
      const { latitude, longitude } = await getCurrentPosition()
      setCoords({ latitude, longitude })
      await shiftStore.loadByCoords(latitude, longitude)
    } catch (e) {
      console.warn(e)
    }
  }, [shiftStore])

  useEffect(() => void load(), [load])

  const onPressItem = useCallback(
    (id: string) => {
      shiftStore.select(id)
      navigation.navigate('ShiftDetail', { id })
    },
    [navigation],
  )

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Shift>) => (
      <TouchableOpacity onPress={() => onPressItem(item.id)}>
        <ShiftListItem item={item} />
      </TouchableOpacity>
    ),
    [navigation],
  )

  if (shiftStore.loading && shiftStore.shifts.length === 0) {
    return <LoadingComponent />
  }

  if (shiftStore.error && shiftStore.shifts.length === 0) {
    return <ErrorComponent error={shiftStore.error} onPress={load} />
  }

  return (
    <FlatList
      removeClippedSubviews
      data={shiftStore.shifts}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={10}
      refreshControl={<RefreshControl refreshing={shiftStore.loading} onRefresh={load} />}
      ListHeaderComponent={coords ? <ListHeader coords={coords} /> : null}
    />
  )
})
