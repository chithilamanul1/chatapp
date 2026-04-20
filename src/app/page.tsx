"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Calculator from "@/components/Calculator";
import ChatInterface from "@/components/ChatInterface";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Ghost Auth Logic
  const handleUnlock = async (adminType: 1 | 2) => {
    setIsLoading(true);
    
    // In a real stealth app, these credentials would be stored in .env
    // and would correspond to dedicated stealth accounts.
    const email = adminType === 1 ? "user1@stealth.com" : "user2@stealth.com";
    const password = adminType === 1 ? "password123" : "password123";

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      
      if (error) {
        // "The Fake Error": If login fails, just show a generic error state or do nothing
        console.error("Auth failed:", error.message);
        // We stay on the calculator
      } else {
        setCurrentUser(data.user);
        setIsUnlocked(true);
      }
    } catch (err) {
      console.error("Ghost login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950">
      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <motion.div
            key="vault"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <Calculator onUnlock={handleUnlock} />
            
            {/* Standard error or loading indicator hidden to keep it stealthy */}
            {isLoading && (
               <div className="fixed bottom-4 left-4 text-[10px] text-zinc-800">
                  Checking system...
               </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ChatInterface currentUserId={currentUser?.id} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
