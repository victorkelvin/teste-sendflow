import { collection, doc, addDoc, deleteDoc, updateDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'

const COL = 'contacts';

export const addContact = (userId: string, connectionId: string, name: string, phone: string) =>
    addDoc(collection(db, COL), {userId, connectionId, name, phone, createdAt: Date.now()})

export const updateContact = (id: string, data: {name: string, phone: string}) =>
    updateDoc(doc(db, COL, id), data)

export const deleteContact = (id: string) =>
    deleteDoc(doc(db, COL, id))