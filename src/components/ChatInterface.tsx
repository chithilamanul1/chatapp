"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { ADMIN_ID_1, ADMIN_ID_2 } from "@/lib/constants";
import { Search, MoreVertical, Plus, Smile, Mic, Send, Paperclip } from "lucide-react";
// We'll mock EmojiPicker and VoiceRecorder for now until dependencies are verified
import ChatList from "./ChatList";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

interface ChatInterfaceProps {
  currentUserId: string;
}

export default function ChatInterface({ currentUserId }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [activeChat, setActiveChat] = useState({
    name: currentUserId === ADMIN_ID_1 ? "Partner" : "Admin",
    id: currentUserId === ADMIN_ID_1 ? ADMIN_ID_2 : ADMIN_ID_1,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=stealth",
    online: true
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  // Subscribe to real-time messages
  useEffect(() => {
    const channel = supabase
      .channel('messages')
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'messages',
        filter: `recipient_id=eq.${currentUserId}`
      }, (payload) => {
        setMessages((prev) => [...prev, payload.new]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId]);

  // Scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (content: string, type: string = 'text', mediaUrl?: string) => {
    const newMessage = {
      content,
      type,
      media_url: mediaUrl,
      sender_id: currentUserId,
      recipient_id: activeChat.id,
      created_at: new Date().toISOString()
    };

    // Optimistic update
    setMessages((prev) => [...prev, newMessage]);

    const { error } = await supabase.from('messages').insert([newMessage]);
    if (error) console.error("Error sending message:", error);
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-200 overflow-hidden">
      {/* Sidebar - Hidden on mobile when chat is active */}
      <div className="hidden md:flex flex-col w-1/3 max-w-[400px] border-r border-zinc-900">
        <div className="p-4 flex items-center justify-between bg-zinc-900/50">
          <img src={activeChat.avatar} className="w-10 h-10 rounded-full bg-zinc-800" alt="Profile" />
          <div className="flex gap-4">
            <MoreVertical className="w-5 h-5 text-zinc-400 cursor-pointer" />
          </div>
        </div>
        
        <div className="p-3">
          <div className="relative group">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search or start new chat" 
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 rounded-lg text-sm focus:outline-none placeholder:text-zinc-500"
            />
          </div>
        </div>

        <ChatList activeChatId={activeChat.id} />
      </div>

      {/* Main Chat Window */}
      <div className="flex-1 flex flex-col relative bg-[#0b0b0b]">
        {/* Chat Background Pattern (Minimalist dark) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }} />

        {/* Header */}
        <div className="z-10 p-4 border-b border-zinc-900 glass flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={activeChat.avatar} className="w-10 h-10 rounded-full bg-zinc-800" alt="Profile" />
            <div>
              <div className="font-semibold">{activeChat.name}</div>
              <div className="text-xs text-emerald-500">{activeChat.online ? 'Online' : 'Offline'}</div>
            </div>
          </div>
          <div className="flex gap-4">
            <MoreVertical className="w-5 h-5 text-zinc-400 cursor-pointer" />
          </div>
        </div>

        {/* Message Feed */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 md:px-12 space-y-4 no-scrollbar z-10"
        >
          <AnimatePresence>
            {messages.map((msg, i) => (
              <MessageBubble 
                key={i} 
                message={msg} 
                isMe={msg.sender_id === currentUserId} 
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Chat Input */}
        <div className="p-4 z-10">
          <ChatInput onSend={sendMessage} />
        </div>
      </div>
    </div>
  );
}
