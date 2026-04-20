"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, CheckCheck, Play, Pause } from "lucide-react";

interface MessageBubbleProps {
  message: any;
  isMe: boolean;
}

export default function MessageBubble({ message, isMe }: MessageBubbleProps) {
  const isText = message.type === 'text' || !message.type;
  const isImage = message.type === 'image';
  const isVideo = message.type === 'video';
  const isVoice = message.type === 'voice';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-2`}
    >
      <div 
        className={`
          relative max-w-[85%] md:max-w-[60%] p-1 rounded-xl shadow-sm
          ${isMe ? 'chat-bubble-sent text-white' : 'chat-bubble-received text-zinc-100'}
        `}
      >
        {/* Media Content */}
        {isImage && (
          <div className="rounded-lg overflow-hidden mb-1">
            <img src={message.media_url} alt="Media" className="max-w-full h-auto" />
          </div>
        )}

        {isVideo && (
          <div className="rounded-lg overflow-hidden mb-1">
            <video src={message.media_url} controls className="max-w-full h-auto" />
          </div>
        )}

        {/* Voice Note UI */}
        {isVoice && (
          <div className="flex items-center gap-3 p-2 min-w-[200px]">
            <div className="w-10 h-10 rounded-full bg-zinc-700/50 flex items-center justify-center flex-shrink-0">
               <Play className="w-5 h-5" />
            </div>
            <div className="flex-1 flex flex-col gap-1">
                <div className="h-1 bg-zinc-600 rounded-full w-full relative">
                    <div className="absolute left-0 top-0 h-full bg-emerald-400 rounded-full" style={{ width: '40%' }} />
                    <div className="absolute left-[40%] top-1/2 -translate-y-1/2 w-3 h-3 bg-emerald-400 rounded-full shadow" />
                </div>
                <div className="flex justify-between text-[10px] text-zinc-300">
                    <span>0:12</span>
                </div>
            </div>
          </div>
        )}

        {/* Text Content */}
        {isText && (
          <div className="px-3 py-1 text-[15px]">
            {message.content}
          </div>
        )}

        {/* Footer: Time & Status */}
        <div className={`flex justify-end items-center gap-1 px-2 pb-1 ${isText ? '-mt-1' : ''}`}>
          <span className="text-[10px] opacity-60">
            {new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          {isMe && (
            <CheckCheck className="w-3 h-3 text-emerald-300" />
          )}
        </div>
      </div>
    </motion.div>
  );
}
