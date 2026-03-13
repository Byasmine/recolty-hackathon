import React from 'react';
import { MessageSquare, Send, Search, Users, MoreVertical, Phone, Video, Image as ImageIcon, Smile } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const contacts = [
    { id: 1, name: 'Agence Agricole Béja', status: 'En ligne', avatar: 'AB', lastMsg: 'Votre rapport est prêt.', time: '10:30', unread: 2 },
    { id: 2, name: 'Sami (Vendeur Intrants)', status: 'Hors ligne', avatar: 'SV', lastMsg: 'Les prix ont baissé.', time: 'Hier', unread: 0 },
    { id: 3, name: 'Expert Agronome', status: 'En ligne', avatar: 'EA', lastMsg: 'Je passe demain à 8h.', time: 'Lun', unread: 0 },
];

export default function Messaging() {
    const { t } = useTranslation();
    return (
        <div className="h-[calc(100vh-140px)] flex gap-6 overflow-hidden">
            {/* Sidebar: Conversations */}
            <div className="w-80 flex flex-col bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50">
                    <h2 className="text-xl font-black text-slate-800 tracking-tight mb-4">{t('common.messages')}</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Rechercher..." className="w-full h-10 pl-10 pr-4 bg-slate-50 rounded-xl outline-none text-sm font-medium" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {contacts.map(contact => (
                        <div key={contact.id} className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${contact.id === 1 ? 'bg-brand/5 border border-brand/10' : 'hover:bg-slate-50'}`}>
                            <div className="relative">
                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-black text-brand shadow-inner">
                                    {contact.avatar}
                                </div>
                                {contact.status === 'En ligne' && (
                                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-0.5">
                                    <h3 className="font-bold text-slate-800 text-sm truncate">{contact.name}</h3>
                                    <span className="text-[10px] text-slate-400 font-bold uppercase">{contact.time}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <p className="text-xs text-slate-500 truncate">{contact.lastMsg}</p>
                                    {contact.unread > 0 && (
                                        <span className="w-5 h-5 rounded-full bg-brand text-white text-[10px] flex items-center justify-center font-black">
                                            {contact.unread}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden relative">
                {/* Chat Header */}
                <div className="h-20 px-8 border-b border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-black text-brand">AB</div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-sm">Agence Agricole Béja</h3>
                            <span className="text-[10px] text-green-500 font-black uppercase tracking-widest">En ligne</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-xl transition-all"><Phone size={20} /></button>
                        <button className="p-2 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-xl transition-all"><Video size={20} /></button>
                        <button className="p-2 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-xl transition-all"><MoreVertical size={20} /></button>
                    </div>
                </div>

                {/* Messages Container */}
                <div className="flex-1 p-8 overflow-y-auto space-y-6 bg-slate-50/30">
                    <div className="flex justify-center">
                        <span className="px-3 py-1 rounded-full bg-white border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">Aujourd'hui</span>
                    </div>

                    <div className="flex gap-3 max-w-[80%]">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex-shrink-0 flex items-center justify-center font-black text-xs text-brand">AB</div>
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm">
                            <p className="text-sm text-slate-600 leading-relaxed">Bonjour Mohamed ! Nous avons bien reçu vos analyses de sol. Votre rapport de recommandation est prêt et disponible dans votre dashboard.</p>
                            <span className="text-[9px] text-slate-400 font-bold block mt-2 text-right">10:30</span>
                        </div>
                    </div>

                    <div className="flex flex-row-reverse gap-3 max-w-[80%] ml-auto">
                        <div className="w-8 h-8 rounded-full bg-brand flex-shrink-0 flex items-center justify-center font-black text-xs text-white">M</div>
                        <div className="bg-brand p-4 rounded-2xl rounded-tr-none text-white shadow-lg shadow-brand/20">
                            <p className="text-sm leading-relaxed">Super news ! Est-ce que je peux passer à l'agence cet après-midi pour en discuter avec l'expert ?</p>
                            <span className="text-[9px] text-white/60 font-bold block mt-2 text-right">10:45</span>
                        </div>
                    </div>
                </div>

                {/* Message Input */}
                <div className="p-6 bg-white border-t border-slate-50">
                    <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-2 pl-4">
                        <button className="text-slate-400 hover:text-brand transition-colors"><Smile size={20} /></button>
                        <button className="text-slate-400 hover:text-brand transition-colors"><ImageIcon size={20} /></button>
                        <input
                            type="text"
                            placeholder={t('messaging.type_message') || "Écrivez votre message..."}
                            className="flex-1 bg-transparent py-2 outline-none text-sm font-medium"
                        />
                        <button className="w-10 h-10 bg-brand text-white rounded-xl flex items-center justify-center shadow-lg shadow-brand/20 hover:scale-105 active:scale-95 transition-all">
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
