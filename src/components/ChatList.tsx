"use client";

import React from "react";
import { CheckCheck } from "lucide-react";

interface ChatListProps {
  activeChatId: string;
}

export default function ChatList({ activeChatId }: ChatListProps) {
  const mockChats = [
    {
        id: "target-id",
        name: "Partner",
        lastMessage: "See you later!",
        time: "20:42",
        unread: 0,
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=stealth",
        online: true
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto">
      {mockChats.map((chat) => (
        <div 
          key={chat.id}
          className={`
            flex items-center gap-3 p-3 cursor-pointer hover:bg-zinc-900 transition-colors
            ${chat.id === activeChatId ? 'bg-zinc-900 border-l-4 border-emerald-500' : ''}
          `}
        >
          <img src={chat.avatar} className="w-12 h-12 rounded-full bg-zinc-800" alt="Avatar" />
          <div className="flex-1 border-b border-zinc-900 pb-3">
            <div className="flex justify-between items-center mb-1">
              <span className="font-medium text-zinc-100">{chat.name}</span>
              <span className="text-[10px] text-zinc-500">{chat.time}</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <CheckCheck className="w-3 h-3 text-emerald-500" />
                <span className="text-xs text-zinc-500 truncate max-w-[200px]">{chat.lastMessage}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
