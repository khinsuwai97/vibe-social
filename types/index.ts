export interface User {
  id: number;
  name: string;
  username: string;
  avatar: string;
}

export interface Post {
  id: number;
  user: User;
  content: string;
  image: string | null;
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
  timestamp: string;
}

export interface Notification {
  id: number;
  type: "like" | "comment" | "follow";
  user: string;
  content: string;
  time: string;
  read: boolean;
}

export interface Message {
  id: number;
  user: User;
  lastMessage: string;
  time: string;
  unread: number;
}

export interface ChatMessage {
  id: number;
  sender: "me" | "them";
  text: string;
  time: string;
}

export interface WebSocketEvent {
  type: "like" | "comment" | "notification" | "message";
  postId?: number;
  liked?: boolean;
  notification?: Notification;
  message?: ChatMessage;
}

export type ViewType = "feed" | "explore" | "messages" | "profile";
