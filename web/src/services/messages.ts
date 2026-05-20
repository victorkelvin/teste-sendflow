import { collection, doc, addDoc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { MessageStatus } from '../types';

const COL = 'messages';

export const addMessage = (data: {
    userId: string
    connectionId: string
    contactIds: string[]
    body: string
    status: MessageStatus
    scheduledAt: number | null
}) => addDoc(collection(db,COL), {...data, sentAt: null, createdAt: Date.now()});


export const updateMessage = (id: string, data: Partial<{body: string, contactIds: string[], scheduledAt: number | null, status: MessageStatus}>) =>
    updateDoc(doc(db, COL, id), data);

export const deleteMessage = (id: string) =>
    deleteDoc(doc(db, COL, id))