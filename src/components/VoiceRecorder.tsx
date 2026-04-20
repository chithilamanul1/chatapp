"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { Trash2, Mic, ChevronLeft } from "lucide-react";

interface VoiceRecorderProps {
  onCancel: () => void;
  onComplete: (blob: Blob) => void;
}

export default function VoiceRecorder({ onCancel, onComplete }: VoiceRecorderProps) {
  const [seconds, setSeconds] = useState(0);
  const [isCancelled, setIsCancelled] = useState(false);
  const x = useMotionValue(0);
  const opacity = useTransform(x, [0, -100], [1, 0]);
  
  const timerRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    // Start timer
    timerRef.current = setInterval(() => {
        setSeconds(s => s + 1);
    }, 1000);

    // Start recording
    navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
            const recorder = new MediaRecorder(stream);
            mediaRecorderRef.current = recorder;
            recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
            recorder.onstop = () => {
                if (!isCancelled) {
                    const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                    onComplete(blob);
                }
                stream.getTracks().forEach(track => track.stop());
            };
            recorder.start();
        })
        .catch(err => {
            console.error("Recording error:", err);
            onCancel();
        });

    return () => {
        clearInterval(timerRef.current);
        if (mediaRecorderRef.current?.state !== 'inactive') {
            mediaRecorderRef.current?.stop();
        }
    };
  }, []);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center justify-between bg-zinc-900 rounded-xl p-2 px-4 shadow-lg border border-zinc-800 w-full">
      <div className="flex items-center gap-3">
        <motion.div 
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-2.5 h-2.5 bg-red-500 rounded-full" 
        />
        <span className="text-zinc-200 font-mono">{formatTime(seconds)}</span>
      </div>

      <div className="flex-1 flex justify-center items-center overflow-hidden">
        <motion.div 
          style={{ x, opacity }}
          className="flex items-center gap-2 text-zinc-500 text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Slide to cancel
        </motion.div>
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: -150, right: 0 }}
        style={{ x }}
        onDrag={(event, info) => {
            if (info.offset.x < -100) {
                setIsCancelled(true);
                onCancel();
            }
        }}
        className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center cursor-pointer z-20"
      >
        <Mic className="w-5 h-5 text-white" />
      </motion.div>
    </div>
  );
}
