import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { environment } from '../environments/environment';

// La API puede tardar varios segundos: se espera hasta 2 minutos antes de cancelar.
const REQUEST_TIMEOUT_MS = 120_000;

interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
}

// Respuesta del API: { answer, citations, used_filter, model }. Solo se muestra `answer`.
interface ChatResponse {
  answer: string;
  citations?: unknown[];
  used_filter?: unknown;
  model?: string;
}

function extractReply(data: unknown): string {
  const d = data as Partial<ChatResponse> | null;
  if (d && typeof d.answer === 'string') return d.answer;
  return 'No pude interpretar la respuesta del servidor.';
}

export function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', text: '¡Hola! ¿En qué puedo ayudarte con tus seguros?' },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setLoading(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(`${environment.apiUrl.replace(/\/$/, '')}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.text();
      let data: unknown = raw;
      try {
        data = JSON.parse(raw);
      } catch {
        /* texto plano */
      }
      setMessages((m) => [...m, { role: 'bot', text: extractReply(data) }]);
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError';
      setMessages((m) => [
        ...m,
        {
          role: 'bot',
          text: timedOut
            ? 'La respuesta está tardando demasiado. Intenta de nuevo en un momento.'
            : 'Ocurrió un error al conectar con el asistente. Intenta de nuevo.',
        },
      ]);
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] sm:w-96 h-[28rem] max-h-[75vh] flex flex-col rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between bg-red-600 px-4 py-3 text-white">
            <span className="font-semibold">Asistente de seguros</span>
            <button onClick={() => setIsOpen(false)} aria-label="Cerrar chat">
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                    m.role === 'user' ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-100'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-slate-800 px-3 py-2 text-sm text-slate-300">
                  <Loader2 size={16} className="animate-spin" />
                  Pensando, esto puede tardar unos segundos...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-slate-700 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta..."
              className="flex-1 rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-red-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-red-600 px-3 text-white disabled:opacity-50"
              aria-label="Enviar"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg hover:bg-red-500 transition"
        aria-label="Abrir chat"
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}
