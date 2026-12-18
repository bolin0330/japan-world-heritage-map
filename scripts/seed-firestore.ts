// 用法：pnpm seed          只新增還不存在的遺產，不會動到 Console 上改過的資料
//       pnpm seed --force  以 heritage-data.ts 的內容覆寫全部
//       pnpm seed --fields overview,images
//                          已存在的遺產只更新指定欄位（其他欄位保持原樣），不存在的整筆新增
import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { collection, doc, getDocsFromServer, getFirestore, writeBatch } from 'firebase/firestore'
import type { Heritage } from '../src/types/heritage.ts'
import { heritageData } from './heritage-data.ts'

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`.env.local 缺少 ${name}`)
  return value
}

type Field = Exclude<keyof Heritage, 'id'>

/** 讀取 --fields a,b 參數；沒給時回傳 null。PowerShell 會把逗號轉成空白，所以兩者都接受。 */
function parseFields(): Field[] | null {
  const index = process.argv.indexOf('--fields')
  if (index === -1) return null
  const names = (process.argv[index + 1] ?? '').split(/[\s,]+/).filter(Boolean)
  const known = new Set(Object.keys(heritageData[0]!).filter((key) => key !== 'id'))
  const unknown = names.filter((name) => !known.has(name))
  if (names.length === 0 || unknown.length > 0) {
    throw new Error(
      `--fields 需要以逗號分隔的欄位名稱，無效的有：${unknown.join(', ') || '（未提供）'}`,
    )
  }
  return names as Field[]
}

async function seed() {
  // 先檢查參數，避免登入後才發現打錯
  const fieldNames = parseFields()
  const app = initializeApp({
    apiKey: requireEnv('VITE_FIREBASE_API_KEY'),
    authDomain: requireEnv('VITE_FIREBASE_AUTH_DOMAIN'),
    projectId: requireEnv('VITE_FIREBASE_PROJECT_ID'),
    appId: requireEnv('VITE_FIREBASE_APP_ID'),
  })
  const email = requireEnv('SEED_EMAIL')
  const password = requireEnv('SEED_PASSWORD')
  const { user } = await signInWithEmailAndPassword(getAuth(app), email, password)
  console.log(`已登入，UID：${user.uid}`)

  const heritages = collection(getFirestore(app), 'heritages')
  const existingIds = new Set((await getDocsFromServer(heritages)).docs.map(({ id }) => id))
  const force = process.argv.includes('--force')

  const batch = writeBatch(heritages.firestore)
  let created = 0
  let updated = 0
  for (const { id, ...fields } of heritageData) {
    const ref = doc(heritages, id)
    if (force || !existingIds.has(id)) {
      batch.set(ref, fields)
      created++
    } else if (fieldNames) {
      const picked = Object.fromEntries(fieldNames.map((name) => [name, fields[name]]))
      batch.set(ref, picked, { merge: true })
      updated++
    }
  }
  await batch.commit()

  const skipped = heritageData.length - created - updated
  console.log(`整筆寫入 ${created} 筆，更新欄位 ${updated} 筆，略過 ${skipped} 筆`)
}

try {
  await seed()
  process.exit(0)
} catch (error) {
  console.error('匯入失敗：', error instanceof Error ? error.message : error)
  process.exit(1)
}
