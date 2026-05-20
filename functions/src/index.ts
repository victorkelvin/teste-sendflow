import { onSchedule } from 'firebase-functions/v2/scheduler'
import { initializeApp } from 'firebase-admin/app'
import { getFirestore, Timestamp } from 'firebase-admin/firestore'

initializeApp()
const db = getFirestore()

export const processScheduledMessages = onSchedule('every 1 minutes', async () => {
  const now = Timestamp.now()

  const snap = await db
    .collection('messages')
    .where('status', '==', 'scheduled')
    .where('scheduledAt', '<=', now.toMillis())
    .get()

  if (snap.empty) return

  const batch = db.batch()
  snap.docs.forEach((d) => {
    batch.update(d.ref, { status: 'sent', sentAt: now.toMillis() })
  })

  await batch.commit()
})