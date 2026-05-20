import { useState, useEffect } from "react";
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase'
import { Connection } from '../types'

export const useConnections = (userId: string | null ) => {
    const [connections, setConnections] = useState<Connection[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        if (!userId) return;
        const q = query(collection(db, 'connections'), where('userId', '==', userId), orderBy('createdAt', 'desc'))
        const unsub = onSnapshot(q, (snap) => {
            setConnections(snap.docs.map((d) => ({id: d.id, ...d.data()} as Connection)));
            setLoading(false);
        })
        return unsub

    }, [userId])
    return {connections, loading}
};

