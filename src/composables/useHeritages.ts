import { onMounted, ref } from 'vue'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '@/firebase/init'
import { REGIONS, type Heritage } from '@/types/heritage'

/** 資料會在 Console 手動編輯，先擋掉會讓地圖出錯的內容。 */
function canBePlaced({ lat, lng, region }: Heritage) {
  return Number.isFinite(lat) && Number.isFinite(lng) && REGIONS.includes(region)
}

/** 從 Firestore 讀取所有遺產，元件掛載時讀一次。 */
export function useHeritages() {
  const heritages = ref<Heritage[]>([])
  const isLoading = ref(true)
  const error = ref<unknown>(null)

  onMounted(async () => {
    try {
      const snapshot = await getDocs(collection(db, 'heritages'))
      const all = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }) as Heritage)
      heritages.value = all.filter((heritage) => {
        const isValid = canBePlaced(heritage)
        if (!isValid) console.warn(`略過 heritages/${heritage.id}：lat、lng 或 region 不正確`)
        return isValid
      })
    } catch (cause) {
      error.value = cause
      console.error('讀取遺產資料失敗', cause)
    } finally {
      isLoading.value = false
    }
  })

  return { heritages, isLoading, error }
}
