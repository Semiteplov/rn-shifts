import { flow, makeAutoObservable, runInAction } from 'mobx'
import { getShiftsByCoords } from '@api/service'
import type { Shift } from '@dto/Shift'

export class ShiftStore {
  shifts: Shift[] = []
  loading = false
  error: string | null = null
  selectedId: string | null = null

  get selected(): Shift | undefined {
    return this.shifts.find(s => s.id === this.selectedId)
  }

  select = (id: string) => {
    this.selectedId = id
  }

  loadByCoords = async (lat: number, lon: number) => {
    this.loading = true
    this.error = null
    try {
      const data = await getShiftsByCoords(lat, lon)
      runInAction(() => {
        this.shifts = data
      })
    } catch (e: any) {
      runInAction(() => {
        this.error = e?.message ?? 'Unknown error'
      })
    } finally {
      runInAction(() => {
        this.loading = false
      })
    }
  }

  constructor() {
    makeAutoObservable(this)
  }
}

export const shiftStore = new ShiftStore()
