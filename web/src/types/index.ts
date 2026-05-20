
export interface Connection {
    id: string
    userId: string
    name: string
    createdAt: number
};

export interface Contact {
    id: string
    userId: string
    connectionId: string
    name: string
    phone: string
    createdAt: number
};

export type MessageStatus = 'scheduled' | 'sent' | 'failed';

export interface Message {
    id: string
    userId: string
    connectionId: string
    contactIds: string[]
    body: string
    status: MessageStatus
    scheduledAt: number | null
    sentAt: number | null
    createdAt: number
};