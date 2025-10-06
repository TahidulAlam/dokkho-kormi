// components/types.ts
export interface Message {
  id: number;
  text: string;
  sender: "me" | "them";
  time: string;
}

export interface Contact {
  id: number;
  name: string;
  message: string;
  time: string;
  avatar: string;
  messages: Message[];
  online?: boolean;
  unread?: number;
}