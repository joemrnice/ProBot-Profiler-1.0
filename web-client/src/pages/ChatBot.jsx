import { useState, useRef, useEffect } from "react";
import axios from "axios";
import ChatBotEditor from "../components/ChatBotEditor";

import "../App.css";

export default function ChatEditor() {
    const [code, setCode] = useState("💬\n");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [typing, setTyping] = useState(false);
    const outputRef = useRef(null);
    const editorContainerRef = useRef(null);

    // Scroll to bottom when messages change
    useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
    }, [messages]);

    // Auto-resize editor container
    useEffect(() => {
        if (editorContainerRef.current) {
            const lines = code.split('\n').length;
            const minHeight = 80;
            const lineHeight = 18;
            const newHeight = Math.max(minHeight, Math.min(lines * lineHeight + 20, 200));
            editorContainerRef.current.style.height = `${newHeight}px`;
        }
    }, [code]);

    const handleRunCode = async () => {
        if (!code.trim()) {
            setMessages(prev => [
                ...prev,
                { id: Date.now(), type: "error", content: "Please enter a valid prompt" }
            ]);
            return;
        }
        
        const userMessage = {
            id: Date.now(),
            type: "user",
            content: code
        };
        
        setMessages(prev => [...prev, userMessage]);
        setCode("💬\n");
        setLoading(true);
        setTyping(true);
        
        try {
            const response = await axios.post("http://localhost:5000/run-bot", { 
                input: userMessage.content 
            });
            
            const botMessage = {
                id: Date.now() + 1,
                type: "bot",
                content: "💬\n"
            };
            
            setMessages(prev => [...prev, botMessage]);
            
            const lines = response.data.output.split("\n");
            let fullResponse = "💬\n";
            
            for (let i = 0; i < lines.length; i++) {
                if (!lines[i]) continue;
                
                for (let j = 0; j < lines[i].length; j++) {
                    fullResponse += lines[i][j];
                    setMessages(prev => prev.map(msg => 
                        msg.id === botMessage.id 
                            ? { ...msg, content: fullResponse + (j === lines[i].length - 1 ? "\n\n" : "💬\n") } 
                            : msg
                    ));
                    await new Promise(resolve => setTimeout(resolve, 20));
                }
            }
        } catch (err) {
            const errorMsg = err.response?.data?.error || err.message;
            setMessages(prev => [
                ...prev,
                { id: Date.now(), type: "error", content: `Error: ${errorMsg}` }
            ]);
        } finally {
            setLoading(false);
            setTyping(false);
        }
    };

    return (
        <div className="p-4 sm:p-6 max-w-3xl mx-auto flex flex-col h-screen">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-600 bg-clip-text text-transparent animate-pulse">
                ProBot Profiler 1.0
            </h1>

            {/* Conversation Pane */}
            <div 
                ref={outputRef}
                className="flex-1 mb-4 flex flex-col bg-white bg-opacity-80 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md border border-purple-100">
                <div className="p-3 bg-gradient-to-r from-purple-200 to-purple-300 text-purple-900 font-semibold text-center text-sm sm:text-base">
                    Conversation {typing && <span className="ml-2 animate-bounce">...</span>}
                </div>
                <div className="flex-1 overflow-y-auto p-4 font-mono bg-transparent">
                    {messages.length === 0 ? (
                        <div className="text-gray-500 italic h-full flex items-center justify-center text-sm sm:text-base">
                            Start typing to begin the conversation...
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {messages.map((msg) => (
                                <div 
                                    key={msg.id}
                                    className={`p-3 sm:p-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] ${
                                        msg.type === "user" ? "bg-purple-400 bg-opacity-60 ml-8 sm:ml-12 border-r-4 border-purple-400" :
                                        msg.type === "error" ? "bg-red-700 bg-opacity-60 mx-4 border-l-4 border-red-400" :
                                        "bg-purple-200 bg-opacity-60 mr-8 sm:mr-12 border-l-4 border-purple-100"
                                    }`}
                                >
                                    <div className="font-semibold mb-1 text-xs sm:text-sm">
                                        {msg.type === "user" ? "You:👩‍💻" : 
                                         msg.type === "error" ? "Error:" : "ProBot:🤖"}
                                    </div>
                                    <div className="whitespace-pre-wrap break-words text-xs sm:text-sm">
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Input Pane with Integrated Send Button */}
            <div 
                ref={editorContainerRef}
                className="flex flex-col bg-white bg-opacity-80 rounded-4xl shadow-2xl overflow-hidden backdrop-blur-md border border-purple-100 transition-all duration-300 min-h-[100px] sm:min-h-[100px]">
                <ChatBotEditor 
                    code={code} 
                    setCode={setCode}
                    handleRunCode={handleRunCode}
                    loading={loading}
                    className="w-full font-mono text-sm sm:text-base"
                />
            </div>
        </div>
    );
}