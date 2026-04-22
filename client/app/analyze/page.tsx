"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Send,
    Paperclip,
    Image as ImageIcon,
    FileText,
    X,
    Sparkles,
    ArrowLeft,
    ChevronRight,
    BrainCircuit,
    PanelLeftClose,
    PanelLeftOpen,
    Plus,
    MessageSquare,
    Search,
    Settings,
    MoreHorizontal,
    Trash2,
    User,
    Bot,
    Share2,
    History
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

type Role = "user" | "assistant"

interface Message {
    id: string
    role: Role
    content: string
    timestamp: Date
    attachments?: { name: string; type: string }[]
}

interface Chat {
    id: string
    title: string
    messages: Message[]
    updatedAt: Date
}

export default function AnalyzePage() {
    const [input, setInput] = React.useState("")
    const [files, setFiles] = React.useState<File[]>([])
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true)
    const [chats, setChats] = React.useState<Chat[]>([])
    const [activeChatId, setActiveChatId] = React.useState<string | null>(null)
    const [messages, setMessages] = React.useState<Message[]>([])
    const [isTyping, setIsTyping] = React.useState(false)

    const fileInputRef = React.useRef<HTMLInputElement>(null)
    const scrollRef = React.useRef<HTMLDivElement>(null)

    // Load chats from localStorage on mount
    React.useEffect(() => {
        const savedChats = localStorage.getItem("rootcause_chats")
        if (savedChats) {
            try {
                const parsed = JSON.parse(savedChats)
                // Revive dates
                const revived = parsed.map((c: any) => ({
                    ...c,
                    updatedAt: new Date(c.updatedAt),
                    messages: c.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }))
                }))
                setChats(revived)
            } catch (e) {
                console.error("Failed to load chats", e)
            }
        }
    }, [])

    // Save chats to localStorage whenever they change
    React.useEffect(() => {
        if (chats.length > 0) {
            localStorage.setItem("rootcause_chats", JSON.stringify(chats))
        }
    }, [chats])

    const activeChat = chats.find(c => c.id === activeChatId)

    React.useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages, isTyping])

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFiles([...files, ...Array.from(e.target.files)])
        }
    }

    const removeFile = (index: number) => {
        setFiles(files.filter((_, i) => i !== index))
    }

    const startNewChat = () => {
        setActiveChatId(null)
        setMessages([])
        setInput("")
        setFiles([])
    }

    const deleteChat = (id: string, e: React.MouseEvent) => {
        e.stopPropagation()
        const updated = chats.filter(c => c.id !== id)
        setChats(updated)
        localStorage.setItem("rootcause_chats", JSON.stringify(updated))
        if (activeChatId === id) {
            startNewChat()
        }
    }

    const handleSend = async () => {
        if (!input.trim() && files.length === 0) return

        const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input,
            timestamp: new Date(),
            attachments: files.map(f => ({ name: f.name, type: f.type }))
        }

        const newMessages = [...messages, userMessage]
        setMessages(newMessages)
        setInput("")
        setFiles([]) // Fixed: now empty array
        setIsTyping(true)

        // Mock AI response logic
        setTimeout(() => {
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: `Analysis complete. Based on the logs provided, I've identified a potential bottleneck in the database connection pool. \n\nRecommendation: Increase 'max_connections' in your config or implement connection throttling.`,
                timestamp: new Date()
            }
            const finalMessages = [...newMessages, botMessage]
            setMessages(finalMessages)
            setIsTyping(false)

            // Update or Create chat in history
            if (!activeChatId) {
                const newChat: Chat = {
                    id: Date.now().toString(),
                    title: input.slice(0, 30) + (input.length > 30 ? "..." : "") || "New Analysis",
                    messages: finalMessages,
                    updatedAt: new Date()
                }
                setChats([newChat, ...chats])
                setActiveChatId(newChat.id)
            } else {
                setChats(prev => prev.map(c =>
                    c.id === activeChatId
                        ? { ...c, messages: finalMessages, updatedAt: new Date() }
                        : c
                ))
            }
        }, 1500)
    }

    const selectChat = (chat: Chat) => {
        setActiveChatId(chat.id)
        setMessages(chat.messages)
        setInput("")
        setFiles([])
    }

    return (
        <div className="flex h-screen bg-zinc-950 text-white font-sans overflow-hidden">
            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? 280 : 0, opacity: isSidebarOpen ? 1 : 0 }}
                className={cn(
                    "bg-zinc-900/50 border-r border-zinc-800 flex flex-col transition-all duration-300 relative",
                    !isSidebarOpen && "pointer-events-none"
                )}
            >
                <div className="p-4 flex flex-col h-full overflow-hidden">
                    <button
                        onClick={startNewChat}
                        className="flex items-center gap-3 w-full p-3 rounded-xl border border-zinc-800 hover:bg-zinc-800 transition-all text-sm font-medium mb-6 group"
                    >
                        <Plus className="w-4 h-4 text-violet-500 group-hover:scale-110 transition-transform" />
                        New Analysis
                    </button>

                    <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider px-2 mb-2">Recent History</div>
                        {chats.map(chat => (
                            <button
                                key={chat.id}
                                onClick={() => selectChat(chat)}
                                className={cn(
                                    "flex items-center gap-3 w-full p-3 rounded-xl transition-all text-sm text-left group relative",
                                    activeChatId === chat.id ? "bg-violet-600/10 text-violet-400 border border-violet-500/20" : "hover:bg-zinc-800/50 text-zinc-400 border border-transparent"
                                )}
                            >
                                <MessageSquare className="w-4 h-4 flex-shrink-0" />
                                <span className="truncate pr-8">{chat.title}</span>
                                <div className="absolute right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={(e) => deleteChat(chat.id, e)}
                                        className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-red-400"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-zinc-800 space-y-1">
                        <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-zinc-800/50 text-sm text-zinc-400 transition-all">
                            <Settings className="w-4 h-4" />
                            Settings
                        </button>
                        <div className="flex items-center gap-3 w-full p-3 rounded-xl bg-zinc-800/30 text-sm mt-2 border border-zinc-800/50">
                            <div className="w-7 h-7 bg-violet-600 rounded-full flex items-center justify-center text-[10px] font-bold">JD</div>
                            <div className="flex-1 truncate">
                                <p className="text-xs font-bold truncate">John Doe</p>
                                <p className="text-[10px] text-zinc-500">Premium Plan</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col relative overflow-hidden">
                {/* Header */}
                <header className="h-16 border-b border-zinc-800/50 flex items-center justify-between px-4 bg-zinc-950/50 backdrop-blur-md z-10">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 transition-colors"
                        >
                            {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
                        </button>
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-violet-600 p-1 rounded-lg group-hover:scale-110 transition-transform">
                                <BrainCircuit className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-bold tracking-tight text-sm">RootCause AI</span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400">
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>
                </header>

                {/* Chat Display Area */}
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto custom-scrollbar flex justify-center"
                >
                    <div className="max-w-3xl w-full px-4 py-8 space-y-8">
                        {messages.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-8 pt-20">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="w-20 h-20 bg-violet-600/10 rounded-[2rem] flex items-center justify-center border border-violet-500/20 relative"
                                >
                                    <Sparkles className="w-10 h-10 text-violet-500" />
                                    <div className="absolute -inset-4 bg-violet-500/20 blur-3xl rounded-full -z-10" />
                                </motion.div>
                                <div className="space-y-3">
                                    <h1 className="text-4xl font-extrabold tracking-tight">RootCause <span className="text-violet-500 italic">Analysis</span></h1>
                                    <p className="text-zinc-500 text-lg max-w-md mx-auto">Upload logs or describe the system failure to begin deep-dive diagnostics.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl mt-12">
                                    <button
                                        onClick={() => setInput("Can you analyze this crash log for memory issues?")}
                                        className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-left hover:border-violet-500/50 hover:bg-zinc-900 transition-all group"
                                    >
                                        <FileText className="w-6 h-6 text-violet-500 mb-3" />
                                        <p className="font-bold text-sm mb-1">Analyze Logs</p>
                                        <p className="text-xs text-zinc-500 leading-relaxed">Paste system logs or stack traces for instant debugging.</p>
                                    </button>
                                    <button
                                        onClick={() => setInput("What's causing this UI rendering glitch?")}
                                        className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-left hover:border-violet-500/50 hover:bg-zinc-900 transition-all group"
                                    >
                                        <ImageIcon className="w-6 h-6 text-blue-500 mb-3" />
                                        <p className="font-bold text-sm mb-1">Visual RCA</p>
                                        <p className="text-xs text-zinc-500 leading-relaxed">Upload screenshots of errors to identify visual bugs.</p>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8 pb-32">
                                {messages.map((msg) => (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={cn(
                                            "flex gap-4 group",
                                            msg.role === "user" ? "flex-row-reverse" : "flex-row"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1",
                                            msg.role === "assistant" ? "bg-violet-600" : "bg-zinc-800"
                                        )}>
                                            {msg.role === "assistant" ? <Bot className="w-5 h-5 text-white" /> : <User className="w-5 h-5 text-zinc-400" />}
                                        </div>
                                        <div className={cn(
                                            "max-w-[85%] space-y-2",
                                            msg.role === "user" ? "items-end text-right" : "items-start text-left"
                                        )}>
                                            <div className={cn(
                                                "px-4 py-3 rounded-2xl text-sm leading-relaxed",
                                                msg.role === "user" ? "bg-violet-600 text-white" : "bg-zinc-900/80 border border-zinc-800 text-zinc-200"
                                            )}>
                                                {msg.content}
                                                {msg.attachments && msg.attachments.length > 0 && (
                                                    <div className="flex flex-wrap gap-2 mt-3 justify-end">
                                                        {msg.attachments.map((file, i) => (
                                                            <div key={i} className="flex items-center gap-2 bg-zinc-950/50 px-2 py-1.5 rounded-lg border border-zinc-800">
                                                                <FileText className="w-3 h-3 text-violet-400" />
                                                                <span className="text-[10px] font-medium max-w-[80px] truncate">{file.name}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                            <span className="text-[10px] text-zinc-600 font-medium px-1 uppercase tracking-tighter">
                                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </motion.div>
                                ))}
                                {isTyping && (
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center flex-shrink-0">
                                            <Bot className="w-5 h-5 text-white" />
                                        </div>
                                        <div className="flex gap-1 items-center px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-2xl">
                                            <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                            <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                            <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Input Area */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-transparent pt-12 pb-6 px-4">
                    <div className="max-w-3xl mx-auto relative">
                        <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl shadow-2xl focus-within:border-violet-500/50 transition-all ring-1 ring-white/5 overflow-hidden">
                            {/* File Preview */}
                            <AnimatePresence>
                                {files.length > 0 && (
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: "auto" }}
                                        exit={{ height: 0 }}
                                        className="flex gap-2 p-3 bg-zinc-950/50 border-b border-zinc-800 overflow-x-auto no-scrollbar"
                                    >
                                        {files.map((file, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                className="flex items-center gap-2 bg-zinc-800 px-2 py-1.5 rounded-xl border border-zinc-700 min-w-fit"
                                            >
                                                {file.type.startsWith('image/') ? <ImageIcon className="w-3 h-3 text-blue-400" /> : <FileText className="w-3 h-3 text-violet-400" />}
                                                <span className="text-[10px] font-medium truncate max-w-[100px]">{file.name}</span>
                                                <button onClick={() => removeFile(i)} className="text-zinc-500 hover:text-red-400">
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex flex-col p-2">
                                <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault()
                                            handleSend()
                                        }
                                    }}
                                    placeholder="Paste stack trace or system logs..."
                                    className="w-full bg-transparent px-4 py-3 focus:outline-none resize-none text-sm min-h-[50px] max-h-[200px]"
                                    rows={1}
                                    onInput={(e) => {
                                        const target = e.target as HTMLTextAreaElement;
                                        target.style.height = "auto";
                                        target.style.height = target.scrollHeight + "px";
                                    }}
                                />

                                <div className="flex items-center justify-between px-2 pb-1">
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={() => fileInputRef.current?.click()}
                                            className="p-2 hover:bg-zinc-800 rounded-xl transition-colors text-zinc-400"
                                        >
                                            <Paperclip className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 hover:bg-zinc-800 rounded-xl transition-colors text-zinc-400">
                                            <Bot className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <button
                                        onClick={handleSend}
                                        disabled={!input.trim() && files.length === 0}
                                        className={cn(
                                            "p-2 rounded-xl transition-all flex items-center justify-center",
                                            input.trim() || files.length > 0
                                                ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30 active:scale-95"
                                                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                                        )}
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <p className="text-center text-[10px] text-zinc-600 mt-3 font-medium uppercase tracking-widest">
                            Built by RootCause Engineers. AI can make mistakes.
                        </p>
                    </div>
                </div>
            </div>

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                multiple
            />

            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 5px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #27272a;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #3f3f46;
                }
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    )
}
