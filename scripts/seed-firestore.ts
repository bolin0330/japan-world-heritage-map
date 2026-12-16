// 用法：pnpm seed          只新增還不存在的遺產，不會動到 Console 上改過的資料
//       pnpm seed --force  以 heritage-data.ts 的內容覆寫全部
import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { collection, doc, getDocsFromServer, getFirestore, writeBatch } from 'firebase/firestore'
import { heritageData } from './heritage-data.ts'

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`.env.local 缺少 ${name}`)
  return value
}

async function seed() {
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
  const targets = heritageData.filter(({ id }) => force || !existingIds.has(id))

  const batch = writeBatch(heritages.firestore)
  for (const { id, ...fields } of targets) batch.set(doc(heritages, id), fields)
  await batch.commit()

  console.log(`寫入 ${targets.length} 筆，略過已存在的 ${heritageData.length - targets.length} 筆`)
}

try {
  await seed()
  process.exit(0)
} catch (error) {
  console.error('匯入失敗：', error instanceof Error ? error.message : error)
  process.exit(1)
}
