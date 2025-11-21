import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { sendMessageToGemini, generateKurdishSpeech } from '../services/geminiService';
import { Send, Sparkles, Bot, User, RefreshCw, Volume2, Loader2, StopCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

// --- Audio Helper Functions ---

function decodeBase64(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}

async function decodeAudioData(
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
}

export const ChatView: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'model',
            text: 'سڵاو! من **KurdiGen**م.\n\nمن زیرەکی دەستکردی کوردیم، مۆدێلی ٢٠٢٥-٢٠٣٠. دوایین نوێکردنەوەم ٢١/١١/٢٠٢٥ کاتژمێر ٤ی بەیانی بووە.\n\nبە خێرایی و ڕاستەوخۆ هەر پرسیارێکت هەیە یان هەر دەقێکت دەوێت بیکەیتە کوردی، بنووسە. من ئامادەم!',
            timestamp: Date.now()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
    const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    
    // Audio refs
    const audioContextRef = useRef<AudioContext | null>(null);
    const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Focus input on mount
    useEffect(() => {
        inputRef.current?.focus();
        return () => {
            stopAudio(); // Cleanup audio on unmount
        };
    }, []);

    const stopAudio = () => {
        if (audioSourceRef.current) {
            try {
                audioSourceRef.current.stop();
            } catch (e) {
                // Ignore errors if already stopped
            }
            audioSourceRef.current = null;
        }
        setPlayingMessageId(null);
    };

    const handlePlayAudio = async (messageId: string, text: string) => {
        // If already playing this message, stop it
        if (playingMessageId === messageId) {
            stopAudio();
            return;
        }

        // Stop any currently playing audio
        stopAudio();
        setLoadingAudioId(messageId);

        try {
            const base64Audio = await generateKurdishSpeech(text);

            if (base64Audio) {
                if (!audioContextRef.current) {
                    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
                }

                // Resume context if suspended (browser policy)
                if (audioContextRef.current.state === 'suspended') {
                    await audioContextRef.current.resume();
                }

                const audioBytes = decodeBase64(base64Audio);
                const audioBuffer = await decodeAudioData(audioBytes, audioContextRef.current, 24000, 1);

                const source = audioContextRef.current.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(audioContextRef.current.destination);
                
                source.onended = () => {
                    setPlayingMessageId(null);
                    audioSourceRef.current = null;
                };

                audioSourceRef.current = source;
                source.start(0);
                setPlayingMessageId(messageId);
            }
        } catch (error) {
            console.error("Audio playback failed:", error);
            alert("ببورە، نەتوانرا دەنگەکە لێبدرێت.");
        } finally {
            setLoadingAudioId(null);
        }
    };

    const handleSend = async () => {
        if (!inputValue.trim() || isLoading) return;

        stopAudio(); // Stop any playing audio when sending new message

        const userText = inputValue.trim();
        setInputValue('');
        
        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            text: userText,
            timestamp: Date.now()
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        // Create placeholder for AI response
        const aiMessageId = (Date.now() + 1).toString();
        const initialAiMessage: Message = {
            id: aiMessageId,
            role: 'model',
            text: '',
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, initialAiMessage]);

        try {
            const stream = await sendMessageToGemini(userText);
            let fullText = '';

            for await (const chunk of stream) {
                fullText += chunk;
                setMessages(prev => prev.map(msg => 
                    msg.id === aiMessageId 
                        ? { ...msg, text: fullText }
                        : msg
                ));
            }
        } catch (error) {
            setMessages(prev => prev.map(msg => 
                msg.id === aiMessageId 
                        ? { ...msg, text: 'ببورە، کێشەیەک ڕوویدا. تکایە دووبارە هەوڵ بدەرەوە.' }
                        : msg
            ));
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const restartChat = () => {
        stopAudio();
        setMessages([{ 
            id: Date.now().toString(), 
            role: 'model', 
            text: 'سڵاو! من **KurdiGen**م.\n\nمن زیرەکی دەستکردی کوردیم، مۆدێلی ٢٠٢٥-٢٠٣٠. ئامادەم بۆ خزمەت!', 
            timestamp: Date.now() 
        }]);
    };

    return (
        <div className="flex flex-col h-full max-w-4xl mx-auto">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex items-start gap-3 ${
                            msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                        }`}
                    >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                            msg.role === 'user' 
                                ? 'bg-gradient-to-br from-indigo-500 to-purple-600' 
                                : 'bg-gradient-to-br from-yellow-400 to-green-500 shadow-[0_0_10px_rgba(250,204,21,0.3)]'
                        }`}>
                            {msg.role === 'user' ? <User className="w-6 h-6 text-white" /> : <Bot className="w-6 h-6 text-slate-900" />}
                        </div>

                        <div className={`group relative max-w-[85%] p-4 rounded-2xl shadow-lg transition-all duration-300 ${
                            msg.role === 'user'
                                ? 'bg-slate-800 text-white rounded-tr-none border border-slate-700'
                                : 'bg-slate-900/80 backdrop-blur-md text-slate-200 rounded-tl-none border border-slate-700/50'
                        }`}>
                            <div className="prose prose-invert prose-sm max-w-none font-sans leading-relaxed" dir="rtl">
                                {msg.text ? (
                                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                                ) : (
                                    <span className="flex gap-1 items-center h-5">
                                        <span className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                        <span className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                    </span>
                                )}
                            </div>
                            
                            {/* Audio Button for AI messages - Always visible now */}
                            {msg.role === 'model' && msg.text && (
                                <div className="flex items-center justify-end mt-3 pt-2 border-t border-slate-800/50">
                                    <button
                                        onClick={() => handlePlayAudio(msg.id, msg.text)}
                                        disabled={loadingAudioId === msg.id}
                                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                                            playingMessageId === msg.id
                                                ? 'bg-red-500/10 text-red-400 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                                                : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:bg-slate-800 hover:text-yellow-400 hover:border-yellow-400/50'
                                        }`}
                                    >
                                        {loadingAudioId === msg.id ? (
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        ) : playingMessageId === msg.id ? (
                                            <StopCircle className="w-3.5 h-3.5" />
                                        ) : (
                                            <Volume2 className="w-3.5 h-3.5" />
                                        )}
                                        <span>{playingMessageId === msg.id ? 'ڕاگرتن' : 'خوێندنەوە'}</span>
                                        
                                        {/* Audio Wave Animation */}
                                        {playingMessageId === msg.id && (
                                            <div className="flex items-end gap-0.5 h-3 mx-1">
                                                <div className="w-0.5 bg-red-500 rounded-full animate-audio-wave" style={{ animationDelay: '0ms' }}></div>
                                                <div className="w-0.5 bg-red-500 rounded-full animate-audio-wave" style={{ animationDelay: '150ms' }}></div>
                                                <div className="w-0.5 bg-red-500 rounded-full animate-audio-wave" style={{ animationDelay: '300ms' }}></div>
                                                <div className="w-0.5 bg-red-500 rounded-full animate-audio-wave" style={{ animationDelay: '75ms' }}></div>
                                            </div>
                                        )}
                                    </button>
                                </div>
                            )}

                            <div className={`absolute top-full mt-1 text-[10px] text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity px-2 ${msg.role === 'user' ? 'left-0' : 'right-0'}`}>
                                {new Date(msg.timestamp).toLocaleTimeString('ckb-IR', { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-slate-950/80 backdrop-blur-lg border-t border-slate-800">
                <div className="relative flex items-end gap-2 bg-slate-900 p-2 rounded-2xl border border-slate-800 focus-within:border-yellow-500/50 focus-within:shadow-[0_0_20px_rgba(234,179,8,0.1)] transition-all duration-300">
                    <button 
                        onClick={restartChat}
                        className="p-3 text-slate-400 hover:text-yellow-400 hover:bg-slate-800 rounded-xl transition-colors"
                        title="دەستپێکردنەوە"
                    >
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="لێرە بە کوردی بنووسە..."
                        className="w-full bg-transparent text-white p-3 focus:outline-none font-sans text-lg placeholder-slate-500 text-right"
                        disabled={isLoading}
                        dir="rtl"
                    />
                    
                    <button
                        onClick={handleSend}
                        disabled={!inputValue.trim() || isLoading}
                        className={`p-3 rounded-xl flex items-center justify-center transition-all duration-300 ${
                            !inputValue.trim() || isLoading
                                ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                                : 'bg-gradient-to-r from-yellow-500 to-green-600 text-white shadow-lg hover:shadow-yellow-500/20 hover:scale-105 active:scale-95'
                        }`}
                    >
                        {isLoading ? (
                             <Sparkles className="w-5 h-5 animate-spin" />
                        ) : (
                            <Send className="w-5 h-5 ml-0.5 rtl:-rotate-90" />
                        )}
                    </button>
                </div>
                <div className="text-center mt-2 text-[10px] text-slate-600">
                    زیرەکی دەستکرد ٢٠٢٥-٢٠٣٠ | دەنگ و ڕەنگ
                </div>
            </div>
        </div>
    );
};