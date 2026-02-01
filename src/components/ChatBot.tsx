"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IoClose, IoSend } from "react-icons/io5";
import { BsChatFill } from "react-icons/bs";
import Image from "next/image";
import { FaRobot } from "react-icons/fa";
import portfolioData from "@/data/portfolio.json";

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
        { text: `Hello! I'm ${portfolioData.profile.name}'s Portfolio Assistant. How can I help you?`, isBot: true }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const quickQuestions = [
        "What technologies do you work with?",
        "Tell me about your recent projects",
        "How can I contact you for work?"
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen, isLoading]);

    const handleSendMessage = async (text: string) => {
        if (!text.trim() || isLoading) return;

        // Add user message
        const newMessages = [...messages, { text, isBot: false }];
        setMessages(newMessages);
        setInputValue("");
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: text,
                    // Send the last few messages for context if needed, but the API handles history too manually
                    // For simplicity and token limits, we'll send the recent history or just let the API manage it if we structure it right.
                    // The API route expects 'history'
                    history: messages.slice(1).slice(-10) // Exclude initial greeting, keep last 10
                }),
            });

            const data = await response.json();

            if (data.error) {
                setMessages(prev => [...prev, { text: "Sorry, I encountered an error. Please try again later.", isBot: true }]);
            } else {
                setMessages(prev => [...prev, { text: data.response, isBot: true }]);
            }
        } catch (error) {
            console.error("Chat error:", error);
            setMessages(prev => [...prev, { text: "Sorry, something went wrong. Please checking your connection.", isBot: true }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-24 right-6 w-[380px] md:w-[420px] bg-[#0A0A0A] border border-gray-800 rounded-2xl shadow-2xl overflow-hidden z-50 flex flex-col font-sans"
                        style={{ height: '600px', maxHeight: '80vh' }}
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-gray-800 flex items-center gap-3 bg-[#0A0A0A]">
                            <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700 overflow-hidden relative">
                                {portfolioData.profile.avatar ? (
                                    <Image
                                        src={portfolioData.profile.avatar}
                                        alt="Avatar"
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <FaRobot className="text-gray-400" />
                                )}
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0A0A0A]"></div>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white">{portfolioData.profile.name}'s Portfolio Assistant</h3>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    <span className="text-xs text-gray-400">Online</span>
                                </div>
                            </div>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#050505]">
                            <div className="text-xs text-gray-500 text-center my-2">
                                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>

                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                                >
                                    {msg.isBot && (
                                        <div className="w-8 h-8 rounded-full bg-gray-800 flex-shrink-0 mr-2 flex items-center justify-center border border-gray-700 overflow-hidden relative">
                                            {portfolioData.profile.avatar ? (
                                                <Image
                                                    src={portfolioData.profile.avatar}
                                                    alt="Bot"
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <FaRobot className="text-gray-400 text-xs" />
                                            )}
                                        </div>
                                    )}
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${msg.isBot
                                            ? 'bg-[#1A1A1A] text-gray-200 rounded-tl-none border border-gray-800'
                                            : 'bg-white text-black rounded-tr-none'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}

                            {/* Quick Actions (only show if last message was from bot) */}
                            {messages.length > 0 && messages[messages.length - 1].isBot && (
                                <div className="flex flex-col gap-2 mt-4 ml-10">
                                    <p className="text-xs text-gray-500 mb-1">Quick questions:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {quickQuestions.map((q, i) => (
                                            <button
                                                key={i}
                                                onClick={() => handleSendMessage(q)}
                                                className="text-left text-xs bg-[#1A1A1A] hover:bg-[#252525] text-gray-300 border border-gray-800 rounded-lg px-3 py-2 transition-colors"
                                            >
                                                {q}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />

                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="w-8 h-8 rounded-full bg-gray-800 flex-shrink-0 mr-2 flex items-center justify-center border border-gray-700 overflow-hidden relative">
                                        <FaRobot className="text-gray-400 text-xs" />
                                    </div>
                                    <div className="bg-[#1A1A1A] p-3 rounded-2xl rounded-tl-none border border-gray-800 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-[#0A0A0A] border-t border-gray-800">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                                    placeholder="Ask me about my work and experience..."
                                    className="w-full bg-[#1A1A1A] border border-gray-800 text-gray-200 text-sm rounded-xl pl-4 pr-10 py-3 focus:outline-none focus:border-gray-600 focus:ring-1 focus:ring-gray-600 transition-all placeholder:text-gray-600"
                                />
                                <button
                                    onClick={() => handleSendMessage(inputValue)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors"
                                    disabled={!inputValue.trim()}
                                >
                                    <IoSend className="text-sm" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-14 h-14 bg-white text-black rounded-full shadow-lg hover:bg-gray-200 transition-all flex items-center justify-center z-50 focus:outline-none"
                aria-label="Toggle Chat"
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <IoClose className="text-2xl" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="relative"
                        >
                            {/* User avatar as icon or Chat Icon */}
                            {/* The image shows an animal avatar, but for the toggle, it usually is an icon or the avatar itself. 
                                 The screenshot shows an 'X' which implies it's open. When closed it's a bit ambiguous but typically a chat element.
                             */}
                            <Image
                                src="/cat-avatar.png" // User didn't provide this, but I'll check if I can use the existing avatar or an icon
                                alt=""
                                width={24}
                                height={24}
                                className="hidden" // Hiding this for now as I don't have the cat icon
                            />
                            <BsChatFill className="text-2xl" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </button>
        </>
    );
}
