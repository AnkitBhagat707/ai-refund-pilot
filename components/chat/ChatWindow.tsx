"use client";

import { useEffect, useRef, useState } from "react";

import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";

interface Message {
  role: "user" | "assistant";
  message: string;
}

interface ChatWindowProps {
  messages: Message[];
  loading: boolean;
  onSend: (message: string) => Promise<void>;
}

export default function ChatWindow({
  messages,
  loading,
  onSend,
}: ChatWindowProps) {
  const [input, setInput] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSend = async () => {
    const message = input.trim();

    if (!message || loading) {
      return;
    }

    await onSend(message);

    setInput("");
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">
        AI Refund Pilot
      </h1>

      <div className="mb-6 flex h-[500px] flex-col gap-4 overflow-y-auto rounded-xl border border-slate-300 p-4">
        {messages.map((message, index) => (
          <MessageBubble
            key={index}
            role={message.role}
            message={message.message}
          />
        ))}

        {loading && (
          <MessageBubble
            role="assistant"
            message="Thinking..."
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      <ChatInput
        value={input}
        onChange={setInput}
        onSend={handleSend}
        loading={loading}
      />
    </div>
  );
}