import { useEffect, useState } from 'react'
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { Message, MessageStatus } from '../types'

export const useMessages = (userId: string | null, connectionId: string | null, statusFilter?: MessageStatus) => {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId || !connectionId) return
    let q = query(
      collection(db, 'messages'),
      where('userId', '==', userId),
      where('connectionId', '==', connectionId),
      orderBy('createdAt', 'desc')
    )
    if (statusFilter) {
      q = query(
        collection(db, 'messages'),
        where('userId', '==', userId),
        where('connectionId', '==', connectionId),
        where('status', '==', statusFilter),
        orderBy('createdAt', 'desc')
      )
    }
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Message))    )
      setLoading(false)
    })
    return unsub
  }, [userId, connectionId, statusFilter])

  return { messages, loading }
}