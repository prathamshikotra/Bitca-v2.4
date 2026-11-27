import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

const KNOWLEDGE_BASE: Record<string, string> = {
  bitca: 'BitCa v2.4 is the official tech club of the Department of Computer Applications at K.C. College, under HSNC University. We explore emerging tech, AI, cloud engineering, and hands-on workshops.',
  visionexa: 'Visionexa \'26 is our flagship inter-collegiate tech fest featuring seven dimensional universes: Techverse, Gameverse, Vibeverse, AIverse, Cyberverse, Humanverse, and Futureverse with competitive prize pools!',
  universes: 'Multiverse 404 features 7 interactive 3D universes: Techverse (Innovation), Gameverse (Play), Vibeverse (Expression), AIverse (Artificial Intelligence), Cyberverse (Digital Survival), Humanverse (Human Identity), and Futureverse (Possibilities). Click [ MULTIVERSE PORTAL ] to explore them!',
  multiverse: 'Multiverse 404 — Reality Not Found is the theme of Visionexa \'26. Scroll to the Events Portal and click [ MULTIVERSE PORTAL ] to dive into the interactive 3D Cosmic Web and all 7 universes!',
  portal: 'Scroll down to the Events Portal section and click [ MULTIVERSE PORTAL ] to enter the 3D Multiverse 404 Cosmic Web experience.',
  date: 'Visionexa \'26 is counting down to 21 December 2026. Check the live countdown timer right here on the home page!',
  techverse: 'Techverse is Sector 01 — The Universe of Innovation, featuring Quantum Network Matrix and Runtime Code Speedrun.',
  gameverse: 'Gameverse is Sector 02 — The Universe of Play, featuring Grid Arena Tournament and HUD Mechanics Prototyping.',
  vibeverse: 'Vibeverse is Sector 03 — The Universe of Expression, featuring Spectral Soundwave DJ Set and Audio Waveform Synthesis.',
  aiverse: 'AIverse is Sector 04 — The Universe of Artificial Intelligence, featuring Neural Logic Masterclass and Generative Models Hackathon.',
  cyberverse: 'Cyberverse is Sector 05 — The Universe of Digital Survival, featuring Zero Trust Protocol Breach and Encrypted Network Sprint.',
  humanverse: 'Humanverse is Sector 06 — The Universe of Human Identity, featuring Creative Identity Lab and Human Ingenuity Challenge.',
  futureverse: 'Futureverse is Sector 07 — The Universe of Possibilities, featuring Deep Space Propulsion and Habitat Genesis Workshop.',
  'kc college': 'K.C. College is a premier heritage institution in Churchgate, Mumbai, operating under HSNC University.',
  principal: 'Dr. Tejashree V. Shanbhag is the I/C Principal of K.C. College, bringing 30+ years of scholarly excellence and guidance.',
  vc: 'Dr. Hemlata K. Baghla is the Vice Chancellor of HSNC University. She completed her Ph.D. at age 25, has published over 200 research papers, and holds the honorary rank of Colonel.',
  geeta: 'Ms. Geeta Brijwani is the Coordinator for BCA (M.Sc, M.Phil, MBA) and has guided hundreds of students to tech industry leadership.',
  hackathon: 'The Visionexa 24h Hackathon challenges teams of 2-4 to build functional tech prototypes. Prize pool is ₹15,000 + trophy + certificates!',
  'squid game': 'The Squid Game Survival Trials feature 5 intense challenge rounds: Ddakji, Blindfold Maze, Flip Stones, Marbles, and the Escape Room.',
  roboverse: 'Roboverse is our robotics and AI hardware exhibition on Day 1 in the Tech Exhibition Hall.',
  events: 'Our 7 Universes host exciting events across Techverse, Gameverse, Vibeverse, AIverse, Cyberverse, Humanverse, and Futureverse — enter the Multiverse Portal to inspect every sector!',
};

export const ChatbotModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; sender: 'bot' | 'user' }>>([
    {
      text: 'Greetings! I am the BitCa v2.4 AI Assistant. Ask me about our 7 Universes, Visionexa \'26 events, K.C. College, or club activities!',
      sender: 'bot',
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyTimersRef = useRef<number[]>([]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    return () => {
      replyTimersRef.current.forEach((id) => window.clearTimeout(id));
      replyTimersRef.current = [];
    };
  }, []);

  const handleSend = () => {
    const query = input.trim();
    if (!query) return;

    const newMessages = [...messages, { text: query, sender: 'user' as const }];
    setMessages(newMessages);
    setInput('');

    const timerId = window.setTimeout(() => {
      const lower = query.toLowerCase();
      let reply = "That's an intriguing question! I can provide info about our Seven Universes, Visionexa '26 events, portal access, K.C. College, or our leadership team. Try asking about 'Hackathon', 'Universes', or 'Portal'!";

      for (const [key, val] of Object.entries(KNOWLEDGE_BASE)) {
        if (lower.includes(key)) {
          reply = val;
          break;
        }
      }

      setMessages((prev) => [...prev, { text: reply, sender: 'bot' }]);
    }, 350);
    replyTimersRef.current.push(timerId);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 p-3.5 sm:p-4 rounded-xl bg-[#050810]/95 border border-[#06b6d4]/50 text-[#06b6d4] hover:text-white hover:border-[#06b6d4] shadow-[0_0_24px_rgba(6,182,212,0.25)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
        aria-label="Toggle BitCa v2.4 AI Chatbot"
      >
        {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6"/> : <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6"/>}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 left-4 sm:left-auto sm:bottom-24 sm:right-6 z-50 sm:w-96 bg-[#050810]/95 border border-[#06b6d4]/30 rounded-xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-4 bg-black/80 border-b border-[#06b6d4]/20 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#06b6d4]/10 text-[#06b6d4] border border-[#06b6d4]/30">
                <Bot className="w-4 h-4"/>
              </div>
              <div>
                <h4 className="text-xs font-bold text-white font-['Orbitron'] tracking-wider">
                  BitCa v2.4 AI Assistant
                </h4>
                <span className="text-[10px] text-[#94a3b8] font-['Space_Mono'] block mt-0.5 uppercase tracking-widest">
                  Multiverse Guide
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-[#94a3b8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4"/>
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 h-72 overflow-y-auto space-y-3 font-['Plus_Jakarta_Sans'] text-xs sm:text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-lg bg-[#06b6d4]/10 border border-[#06b6d4]/25 text-[#06b6d4] flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5"/>
                  </div>
                )}
                <div
                  className={`p-3 rounded-xl max-w-[82%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#06b6d4] text-black font-medium rounded-br-none'
                      : 'bg-black/70 text-white border border-[#06b6d4]/20 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-[#06b6d4]/20 bg-black/80 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about events, hackathon, KC College..."
              className="flex-1 px-3.5 py-2.5 rounded-lg bg-black/70 border border-[#06b6d4]/25 focus:border-[#06b6d4] text-white font-['Plus_Jakarta_Sans'] text-xs outline-none transition-colors"
            />
            <button
              type="submit"
              className="p-2.5 rounded-lg bg-[#06b6d4] text-black hover:bg-[#22d3ee] transition-all cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4"/>
            </button>
          </form>
        </div>
      )}
    </>
  );
};
