"use client";

import React, { useState, useRef } from "react";
import { Smile, Plus, Mic, Send, Paperclip } from "lucide-react";
import VoiceRecorder from "./VoiceRecorder";

interface ChatInputProps {
  onSend: (content: string, type?: string, mediaUrl?: string) => void;
}

export default function ChatInput({ onSend }: ChatInputProps) {
  const [text, setText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (text.trim()) {
      onSend(text);
      setText("");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // In a real app, upload to Supabase Storage here
    // For now, we'll simulate an upload URL
    const type = file.type.startsWith('image/') ? 'image' : 'video';
    onSend(`Sent a ${type}`, type, URL.createObjectURL(file));
  };

  if (isRecording) {
    return <VoiceRecorder onCancel={() => setIsRecording(false)} onComplete={(blob) => {
        setIsRecording(false);
        onSend("Voice Message", "voice", URL.createObjectURL(blob));
    }} />;
  }

  return (
    <div className="flex items-center gap-2 bg-zinc-900 rounded-xl p-2 px-4 shadow-lg border border-zinc-800">
      <Smile className="w-6 h-6 text-zinc-500 cursor-pointer hover:text-emerald-500 transition-colors" />
      <Plus 
        className="w-6 h-6 text-zinc-500 cursor-pointer hover:text-emerald-500 transition-colors" 
        onClick={() => fileInputRef.current?.click()}
      />
      <input 
        type="file" 
        hidden 
        ref={fileInputRef} 
        onChange={handleFileUpload}
        accept="image/*,video/*"
      />
      
      <input 
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        placeholder="Type a message"
        className="flex-1 bg-transparent px-2 py-2 focus:outline-none text-zinc-200 placeholder:text-zinc-600"
      />

      {text.trim() ? (
        <div 
          onClick={handleSend}
          className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-emerald-500 transition-colors"
        >
          <Send className="w-5 h-5 text-white" />
        </div>
      ) : (
        <div 
          onClick={() => setIsRecording(true)}
          className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-zinc-700 transition-colors"
        >
          <Mic className="w-5 h-5 text-zinc-400" />
        </div>
      )}
    </div>
  );
}
