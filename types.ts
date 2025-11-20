export interface Message {
    id: string;
    role: 'user' | 'model';
    text: string;
    timestamp: number;
}

export interface ChatSession {
    id: string;
    messages: Message[];
}

export enum AppView {
    CHAT = 'CHAT',
    ABOUT = 'ABOUT',
    FUTURE = 'FUTURE'
}