import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore'
import { db } from '../lib/firebase'


const COL = 'connections';

export const addConnection = (userId:string, name: string) => 
    addDoc(collection(db, COL), {userId, name, createdAt : Date.now()});

export const updateConnection = (id: string, name: string) =>
    updateDoc(doc(db, COL, id), {name})

export const deleteConnection = (id: string) => 
    deleteDoc(doc(db, COL, id))