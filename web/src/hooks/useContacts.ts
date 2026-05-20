import { useState, useEffect } from 'react';
import {collection, where, orderBy, onSnapshot, query} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Contact } from '../types';


export const useContacts = (userId: string | null, connectionId: string | null) => {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId || !connectionId) return
    const q = query(
      collection(db, 'contacts'),
      where('userId', '==', userId),
      where('connectionId', '==', connectionId),
      orderBy('createdAt', 'desc')
    )
    const unsub = onSnapshot(q, (snap) => {
      setContacts(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Contact)))
      setLoading(false)
    })
    return unsub
  }, [userId, connectionId])

  return { contacts, loading }
}