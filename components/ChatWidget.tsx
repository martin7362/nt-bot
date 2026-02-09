"use client";

import { useState, useRef, useEffect } from "react";

type Message = { role: "user" | "bot"; text: string };
type FileInfo = { name: string; size: number; symbolCount: number; type: string; content?: string };

const BOT_GREETING =
  "Hi! I'm your Nova Translate assistant. Ask me about our services, languages, how to get a quote, or anything else. You can also upload files for symbol counting!";

function countSymbols(text: string): number {
  // Count all Unicode characters including spaces, punctuation, and special characters
  return Array.from(text).length;
}

function getFileType(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  const typeMap: { [key: string]: string } = {
    'txt': 'text',
    'js': 'code',
    'ts': 'code',
    'jsx': 'code',
    'tsx': 'code',
    'html': 'code',
    'css': 'code',
    'json': 'data',
    'md': 'text',
    'py': 'code',
    'java': 'code',
    'cpp': 'code',
    'c': 'code',
    'go': 'code',
    'rs': 'code',
    'php': 'code',
    'rb': 'code',
    'sql': 'data',
    'xml': 'data',
    'yaml': 'data',
    'yml': 'data',
    'csv': 'data',
    'pdf': 'document',
    'doc': 'document',
    'docx': 'document',
    'rtf': 'document'
  };
  return typeMap[ext] || 'unknown';
}

async function processFile(file: File): Promise<FileInfo> {
  const text = await file.text();
  return {
    name: file.name,
    size: file.size,
    symbolCount: countSymbols(text),
    type: getFileType(file.name),
    content: text
  };
}

function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim();
  if (!lower) return "Type a question and I'll do my best to help!";

  // Services
  if (/\b(service|translate|translation|localization|proofread|interpret|legaliz|certif)\b/.test(lower))
    return "We offer translation, translation & editing, proofreading, machine translation editing, ICO/crypto docs, transcreation, interpreting, certification/legalization, localization, multilingual pre-press, and translation quality assessment. Want details on any of these?";
  if (/\b(price|cost|quote|offer|how much)\b/.test(lower))
    return "You can get a custom quote by clicking **Get a Quote** in the header or footer, or email us at office@novatranslate.com. We'll respond quickly with a competitive offer.";
  if (/\b(language|lang|which language)\b/.test(lower))
    return "We work with English, German, Italian, French, Russian, Spanish, Croatian, Czech, Swedish, Chinese, Arabic, Hindi, and more. Tell me your language pair and I can confirm.";
  if (/\b(contact|email|phone|office|where)\b/.test(lower))
    return "We have offices in **Sofia** (32 Cherni Vrah Blvd), **Shumen** (54 Tsar Ivan Alexander St), and **Varna** (106 Vladislav Varnenchik Blvd). Email: office@novatranslate.com or call +359 877 750 460.";
  if (/\b(about|who|company|years)\b/.test(lower))
    return "Nova Translate has over 15 years of experience, 10,000+ projects, and 350+ satisfied clients. We focus on communication as the key to success and treat every project with care.";
  if (/\b(hello|hi|hey)\b/.test(lower))
    return "Hello! How can I help you today?";
  if (/\b(thank|thanks)\b/.test(lower))
    return "You're welcome! Anything else you'd like to know?";
  if (/\b(bye|goodbye)\b/.test(lower))
    return "Goodbye! Feel free to come back anytime.";

  return "I'm not sure about that exact question, but I can help with: our services, getting a quote, languages we support, or contact details. What would you like to know?";
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: BOT_GREETING },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<FileInfo[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, uploadedFiles]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const handleFileUpload = async (files: FileList) => {
    setIsProcessing(true);
    const newFiles: FileInfo[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const fileInfo = await processFile(file);
        newFiles.push(fileInfo);
        
        // Add bot message about the file
        const response = `📁 **${file.name}** uploaded successfully!\n\n📊 **File Analysis:**\n• **Symbols:** ${fileInfo.symbolCount.toLocaleString()}\n• **Size:** ${(fileInfo.size / 1024).toFixed(2)} KB\n• **Type:** ${fileInfo.type}\n\n${fileInfo.symbolCount > 10000 ? '🔥 That\'s a substantial file! Perfect for translation projects.' : '✨ Ready for translation analysis!'}`;
        
        setMessages(prev => [...prev, { role: "bot", text: response }]);
      } catch (error) {
        setMessages(prev => [...prev, { role: "bot", text: `❌ Couldn't process ${file.name}. Please try a text-based file.` }]);
      }
    }
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    setIsProcessing(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setIsTyping(true);
    // Simulate thinking + APCA-inspired "purpose-driven" micro-delay
    setTimeout(() => {
      const reply = getBotResponse(text);
      setMessages((m) => [...m, { role: "bot", text: reply }]);
      setIsTyping(false);
    }, 400 + Math.min(text.length * 8, 200));
  };

  return (
    <>
      {/* Bubble — bottom-right, 2026 Liquid Glass with retrofuturist glow */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg ring-2 ring-white/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:ring-white/60 focus:outline-none focus:ring-4 focus:ring-lexicon-teal/50"
        style={{
          background: "linear-gradient(145deg, #2C4875 0%, #1E3557 50%, #3A5F8A 100%)",
          boxShadow: "0 8px 32px rgba(44, 72, 117, 0.4), inset 0 1px 0 rgba(255,255,255,0.2), 0 0 20px rgba(58, 95, 138, 0.3)",
          backdropFilter: "blur(8px)",
        }}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
            {/* 2026 Professional Chat Bubble Icon */}
            <defs>
              <linearGradient id="botGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2C4875" stopOpacity="0.95"/>
                <stop offset="50%" stopColor="#1E3557" stopOpacity="0.98"/>
                <stop offset="100%" stopColor="#3A5F8A" stopOpacity="0.92"/>
              </linearGradient>
              <filter id="softGlow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* Modern chat bubble with tail */}
            <path
              d="M4 8C4 6.114 5.114 5 7 5h10c1.886 0 3 1.114 3 3v6c0 1.886-1.114 3-3 3h-7l-3 3v-3H7c-1.886 0-3-1.114-3-3V8z"
              stroke="rgba(248,246,243,0.95)"
              strokeWidth="2"
              fill="url(#botGradient)"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#softGlow)"
            />
            
            {/* Three dots - Professional chat indicator */}
            <circle cx="9" cy="11" r="1.2" fill="white" opacity="0.9">
              <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.5s" repeatCount="indefinite"/>
            </circle>
            <circle cx="12" cy="11" r="1.2" fill="white" opacity="0.9">
              <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.5s" begin="0.5s" repeatCount="indefinite"/>
            </circle>
            <circle cx="15" cy="11" r="1.2" fill="white" opacity="0.9">
              <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.5s" begin="1s" repeatCount="indefinite"/>
            </circle>
            
            {/* Subtle pulse effect around the bubble */}
            <path
              d="M4 8C4 6.114 5.114 5 7 5h10c1.886 0 3 1.114 3 3v6c0 1.886-1.114 3-3 3h-7l-3 3v-3H7c-1.886 0-3-1.114-3-3V8z"
              stroke="rgba(58, 95, 138, 0.2)"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate attributeName="opacity" values="0.2;0.05;0.2" dur="3s" repeatCount="indefinite"/>
              <animate attributeName="stroke-width" values="1;2;1" dur="3s" repeatCount="indefinite"/>
            </path>
          </svg>
        )}
      </button>

      {/* Panel — Liquid Glass, Bento-ready */}
      {open && (
        <div
          className="animate-glass-enter fixed bottom-24 right-6 z-40 flex w-[min(400px,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/75 shadow-glass-teal backdrop-blur-glass"
          style={{
            boxShadow: "0 8px 40px rgba(0, 128, 128, 0.18), inset 0 1px 0 rgba(255,255,255,0.6)",
          }}
        >
          {/* Header — Navy and Gold theme */}
          <div className="border-b border-white/20 px-4 py-3" style={{
            background: "linear-gradient(145deg, #2C4875 0%, #1E3557 50%, #3A5F8A 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)"
          }}>
            <h3 className="font-display text-base font-semibold" style={{ color: "#DAA520" }}>
              Nova Translate
            </h3>
            <p className="font-body text-xs" style={{ color: "rgba(218, 165, 32, 0.8)" }}>
              Ask me anything
            </p>
          </div>

          {/* Messages — Bento-style scroll, 16px default spacing */}
          <div className="flex max-h-[320px] min-h-[240px] flex-1 flex-col gap-4 overflow-y-auto p-4">
            {/* File Upload Area - Navy and Gold Design */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative overflow-hidden rounded-xl border-2 border-dashed p-4 transition-all duration-300 ${
                isDragging
                  ? 'border-blue-600 bg-blue-50 scale-[1.02]'
                  : 'border-blue-300 bg-blue-50/30 hover:border-blue-400 hover:bg-blue-50/40'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelect}
                className="absolute inset-0 cursor-pointer opacity-0"
                accept=".txt,.js,.ts,.jsx,.tsx,.html,.css,.json,.md,.py,.java,.cpp,.c,.go,.rs,.php,.rb,.sql,.xml,.yaml,.yml,.csv,.pdf,.doc,.docx,.rtf"
              />
              
              <div className="flex flex-col items-center justify-center space-y-2 text-center">
                {isProcessing ? (
                  <>
                    <div className="flex space-x-1">
                      <div className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#2C4875", animationDelay: "0ms" }} />
                      <div className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#2C4875", animationDelay: "150ms" }} />
                      <div className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#2C4875", animationDelay: "300ms" }} />
                    </div>
                    <p className="font-body text-xs" style={{ color: "#2C4875" }}>Processing files...</p>
                  </>
                ) : (
                  <>
                    <svg className="h-8 w-8" style={{ color: "#2C4875" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <div>
                      <p className="font-body text-xs font-medium" style={{ color: "#2C4875" }}>
                        {isDragging ? 'Drop files here!' : 'Drag & drop files or click to browse'}
                      </p>
                      <p className="font-body text-xs" style={{ color: "rgba(44, 72, 117, 0.7)" }}>Supports text, code, and documents</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Uploaded Files Summary */}
            {uploadedFiles.length > 0 && (
              <div className="rounded-xl p-3" style={{
                background: "linear-gradient(145deg, rgba(44, 72, 117, 0.1), rgba(44, 72, 117, 0.05))",
                border: "1px solid rgba(44, 72, 117, 0.2)"
              }}>
                <h4 className="font-body text-xs font-semibold mb-2" style={{ color: "#2C4875" }}>📊 Upload Summary</h4>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span style={{ color: "rgba(44, 72, 117, 0.7)" }}>Total Files:</span>
                    <span className="font-medium" style={{ color: "#2C4875" }}>{uploadedFiles.length}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span style={{ color: "rgba(44, 72, 117, 0.7)" }}>Total Symbols:</span>
                    <span className="font-medium" style={{ color: "#2C4875" }}>
                      {uploadedFiles.reduce((sum, file) => sum + file.symbolCount, 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span style={{ color: "rgba(44, 72, 117, 0.7)" }}>Total Size:</span>
                    <span className="font-medium" style={{ color: "#2C4875" }}>
                      {(uploadedFiles.reduce((sum, file) => sum + file.size, 0) / 1024).toFixed(2)} KB
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Chat Messages */}
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 font-body text-sm ${
                    msg.role === "user"
                      ? ""
                      : ""
                  }`}
                  style={{
                    background: msg.role === "user" 
                      ? "linear-gradient(145deg, #2C4875 0%, #1E3557 100%)"
                      : "linear-gradient(145deg, rgba(218, 165, 32, 0.1), rgba(218, 165, 32, 0.05))",
                    color: msg.role === "user" ? "white" : "#2C4875",
                    border: msg.role === "user" ? "none" : "1px solid rgba(218, 165, 32, 0.2)",
                    borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                  }}
                >
                  {msg.text.split(/\*\*(.*?)\*\*/g).map((part, j) =>
                    j % 2 === 1 ? <strong key={j}>{part}</strong> : part
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-1 rounded-2xl rounded-bl-md px-4 py-2.5" style={{
                  background: "linear-gradient(145deg, rgba(218, 165, 32, 0.1), rgba(218, 165, 32, 0.05))",
                  border: "1px solid rgba(218, 165, 32, 0.2)"
                }}>
                  <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#2C4875", animationDelay: "0ms" }} />
                  <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#2C4875", animationDelay: "150ms" }} />
                  <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: "#2C4875", animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input — Navy and Gold theme */}
          <div className="border-t p-3 backdrop-blur-sm" style={{
            background: "linear-gradient(145deg, rgba(44, 72, 117, 0.05), rgba(44, 72, 117, 0.02))",
            borderTop: "1px solid rgba(44, 72, 117, 0.1)"
          }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="font-body w-full rounded-xl border px-4 py-2.5 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  borderColor: "rgba(44, 72, 117, 0.3)",
                  color: "#2C4875"
                }}
              />
              <button
                type="submit"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white transition focus:outline-none focus:ring-2"
                style={{
                  background: "linear-gradient(145deg, #DAA520 0%, #B8941F 100%)"
                }}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
