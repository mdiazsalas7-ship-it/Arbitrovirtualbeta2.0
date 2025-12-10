import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles, Trash2, Mic, MicOff, Volume2, StopCircle } from 'lucide-react';
import { askVirtualJudge } from '../services/geminiService'; // 👈 Solo importamos lo que necesitamos
import { ChatMessage } from '../types';
import clsx from 'clsx';

// Truco para TypeScript y SpeechRecognition
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

const VirtualJudge: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Historial inicial
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: '🤵 **Crew Chief FIBA**\n\nHola compañero. Estoy listo para analizar la jugada. Cuéntame qué pasó y te daré la resolución técnica.'
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Cancelar voz al salir
  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  // --- 🔊 LÓGICA DE TEXT-TO-SPEECH (HABLAR) ---
  const speakText = (text: string, id: string) => {
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();

    // Limpiar caracteres markdown para que no los lea
    const cleanText = text.replace(/[*#>]/g, ''); 
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    utterance.lang = 'es-ES'; 
    utterance.rate = 1.1; 
    
    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find(v => v.lang.includes('es') && v.name.includes('Google'));
    if (esVoice) utterance.voice = esVoice;

    utterance.onend = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  // --- 🎤 LÓGICA DEL MICRÓFONO (ESCUCHAR) ---
  const toggleMic = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Tu navegador no soporta voz. Intenta usar Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => (prev ? prev + ' ' + transcript : transcript));
    };

    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userText = input;
    setInput('');

    // 1. Agregar mensaje del usuario
    const newUserMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: userText
    };

    const updatedHistory = [...messages, newUserMsg];
    setMessages(updatedHistory);
    setLoading(true);

    try {
      // 2. Consultar al Juez
      const responseText = await askVirtualJudge(updatedHistory);
      
      const newAiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || 'Error de conexión.'
      };
      setMessages(prev => [...prev, newAiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      
      {/* HEADER FLOTANTE */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-slate-900/90 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl shadow-lg flex items-center justify-center p-0.5 transform rotate-3">
             <img src="https://krakenathletic.com/wp-content/uploads/2024/07/Reff_FIBA.png" alt="Logo" className="w-full h-full object-contain drop-shadow-sm" />
          </div>
          <div>
            <h1 className="font-black text-white text-lg leading-none tracking-tight">JUEZ VIRTUAL</h1>
            <div className="flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <p className="text-[10px] text-slate-300 font-bold tracking-widest uppercase">Crew Chief Activo</p>
            </div>
          </div>
        </div>
        <button 
            onClick={() => setMessages([messages[0]])} 
            className="text-slate-400 hover:text-red-400 p-2 rounded-full hover:bg-white/10 transition-colors"
            title="Reiniciar chat"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto pt-20 p-4 space-y-6 pb-24 bg-slate-50">
        {messages.map((msg) => (
          <div key={msg.id} className={clsx("flex gap-3 max-w-full group animate-in slide-in-from-bottom-2", msg.role === 'user' ? "ml-auto flex-row-reverse max-w-[90%]" : "mr-auto w-full")}>
            
            {/* AVATAR */}
            <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm border mt-1 overflow-hidden", msg.role === 'user' ? "bg-slate-200 border-slate-300" : "bg-white border-orange-200 ring-2 ring-orange-100")}>
              {msg.role === 'user' ? <User size={16} className="text-slate-600" /> : <img src="https://krakenathletic.com/wp-content/uploads/2024/07/Reff_FIBA.png" className="w-full h-full object-cover" />}
            </div>
            
            {/* BURBUJA DE TEXTO */}
            <div className={clsx("relative p-4 shadow-sm text-sm leading-relaxed", 
              msg.role === 'user' 
                ? "bg-slate-800 text-white rounded-2xl rounded-tr-sm" 
                : "bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-tl-sm w-full"
            )}>
              {/* Renderizado HTML seguro */}
              <div dangerouslySetInnerHTML={{ 
                  __html: msg.text
                    .replace(/\n/g, '<br />')
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/Art\. (\d+(\.\d+)*)/g, '<span class="text-orange-600 font-bold bg-orange-50 px-1 rounded">Art. $1</span>')
                }} 
              />

              {/* BOTÓN DE VOZ */}
              {msg.role === 'model' && (
                <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end">
                    <button 
                        onClick={() => speakText(msg.text, msg.id)}
                        className={clsx(
                            "flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all px-2 py-1 rounded-full",
                            speakingId === msg.id 
                                ? "bg-orange-100 text-orange-600 animate-pulse" 
                                : "text-slate-400 hover:text-orange-600 hover:bg-slate-50"
                        )}
                    >
                        {speakingId === msg.id ? (
                            <><StopCircle size={14}/> Detener Audio</>
                        ) : (
                            <><Volume2 size={14}/> Escuchar</>
                        )}
                    </button>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="flex gap-3 w-full animate-pulse">
            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center"><Sparkles size={16} className="text-orange-500" /></div>
            <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
              <span className="text-xs text-slate-400 font-bold mr-2">CONSULTANDO REGLAMENTO...</span>
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '100ms'}}></span>
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '200ms'}}></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT AREA */}
      <div className="p-4 bg-white/80 backdrop-blur-lg border-t border-slate-200 shrink-0 pb-6 safe-area-bottom">
        <div className="relative flex items-center gap-2">
          <button 
            onClick={toggleMic}
            className={clsx(
              "p-3.5 rounded-full transition-all duration-300 shadow-lg border relative overflow-hidden group", 
              isListening 
                ? "bg-red-500 text-white border-red-600 scale-105" 
                : "bg-white text-slate-500 border-slate-200 hover:bg-slate-200"
            )}
          >
             {isListening && <span className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-30"></span>}
             {isListening ? <MicOff size={20} className="relative z-10" /> : <Mic size={20} className="relative z-10" />}
          </button>
          
          <div className="flex-1 relative">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isListening ? "Escuchando jugada..." : "Consulta al Crew Chief..."}
                className={clsx(
                "w-full border text-slate-900 text-sm rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-2 transition-all shadow-inner",
                isListening 
                    ? "bg-red-50 border-red-200 placeholder:text-red-400 ring-red-100"
                    : "bg-slate-100 border-slate-200 focus:ring-orange-500/20 focus:border-orange-500 placeholder:text-slate-400"
                )}
            />
          </div>
          
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="p-3.5 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg active:scale-95"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VirtualJudge;