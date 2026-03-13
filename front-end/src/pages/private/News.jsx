import React, { useState } from 'react';
import {
    Newspaper, Calendar, User, ChevronRight,
    MessageCircle, Heart, Share2, Tag,
    Search, TrendingUp, Filter, Sparkles,
    X, Send, Link as LinkIcon, Image as ImageIcon,
    CheckCircle2, Trash2
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function News() {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const userRole = localStorage.getItem('userRole') || 'farmer';
    const [selectedPost, setSelectedPost] = useState(null);
    const [isReadMoreModalOpen, setIsReadMoreModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [email, setEmail] = useState('');

    const [posts, setPosts] = useState([
        {
            id: 1,
            title: "Nouvelles subventions pour l'irrigation goutte-à-goutte en 2026",
            excerpt: "Le ministère de l'Agriculture a annoncé une nouvelle série de subventions visant à encourager l'adoption de technologies d'irrigation économes en eau...",
            content: "Le ministère de l'Agriculture a annoncé une nouvelle série de subventions visant à encourager l'adoption de technologies d'irrigation économes en eau. Ces subventions couvriront jusqu'à 80% des coûts d'installation pour les exploitations de moins de 10 hectares dans les régions de Béja et Jendouba. L'enveloppe globale s'élève à 50 millions de dinars pour cette année budgétaire.",
            author: "Admin Recolty",
            date: "12 Mars 2026",
            image: "https://images.unsplash.com/photo-1563514223300-bc3ed3935265?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
            category: "Subvention",
            likes: 24,
            comments: 5
        },
        {
            id: 2,
            title: "Comment lutter contre le mildiou de la pomme de terre ?",
            excerpt: "Avec les pluies récentes à Béja, les conditions sont favorables au développement du mildiou. Voici nos conseils pour protéger vos cultures...",
            content: "Avec les pluies récentes à Béja, les conditions sont favorables au développement du mildiou. Voici nos conseils détaillés pour protéger vos cultures : \n\n1. Surveillance accrue : Inspectez vos parcelles quotidiennement, surtout les feuilles du bas.\n2. Traitement préventif : N'attendez pas l'apparition des tâches pour traiter avec un fongicide homologué.\n3. Aération : Évitez les densités de plantation trop élevées pour permettre une bonne circulation de l'air.",
            author: "Expert Agronome",
            date: "10 Mars 2026",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
            category: "Conseils",
            likes: 42,
            comments: 12
        },
        {
            id: 3,
            title: "Évolution des prix du blé dur au marché de Gros",
            excerpt: "Une hausse légère de 5% a été enregistrée cette semaine. Les analystes prévoient une stabilité pour le reste du mois de Mars...",
            content: "Une hausse légère de 5% a été enregistrée cette semaine. Les analystes prévoient une stabilité pour le reste du mois de Mars en raison des stocks confortables et des prévisions de récolte favorables au niveau mondial. Le prix actuel se stabilise autour de 120 DT/quintal pour la qualité supérieure.",
            author: "Observatoire des Prix",
            date: "08 Mars 2026",
            image: "https://images.unsplash.com/photo-1501491154569-1991fa990042?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
            category: "Marché",
            likes: 18,
            comments: 3
        }
    ]);

    const [newPost, setNewPost] = useState({
        title: '',
        category: 'Conseils',
        content: '',
        image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    });

    const handleReadMore = (post) => {
        setSelectedPost(post);
        setIsReadMoreModalOpen(true);
    };

    const handleCreatePost = (e) => {
        e.preventDefault();
        const post = {
            ...newPost,
            id: posts.length + 1,
            excerpt: newPost.content.substring(0, 100) + '...',
            author: "Moi (Agriculteur)",
            date: "Aujourd'hui",
            likes: 0,
            comments: 0
        };
        setPosts([post, ...posts]);
        setIsCreateModalOpen(false);
        setNewPost({ title: '', category: 'Conseils', content: '', image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' });
    };

    const handleDeletePost = (id) => {
        if (window.confirm(t('common.confirm_delete') || "Supprimer cet article ?")) {
            setPosts(posts.filter(p => p.id !== id));
        }
    };

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            setTimeout(() => setIsSubscribed(false), 3000);
            setEmail('');
        }
    };

    const filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tighter flex items-center gap-4">
                        <div className="p-3 bg-brand text-white rounded-[20px] shadow-lg shadow-brand/20">
                            <Newspaper size={32} />
                        </div>
                        {t('news.title')}
                    </h1>
                    <p className="text-slate-500 font-medium mt-2">{t('news.subtitle')}</p>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <TrendingUp size={20} className="text-brand" />
                    <span className="text-xs font-black uppercase tracking-widest text-slate-600">Marché: +2.5%</span>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-8 relative group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-all" size={20} />
                    <input
                        type="text"
                        placeholder={t('news.search_placeholder') || "Rechercher..."}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-16 pl-16 pr-6 bg-white border border-slate-100 rounded-[28px] outline-none font-bold text-slate-700 focus:ring-8 focus:ring-brand/5 focus:border-brand transition-all shadow-sm"
                    />
                </div>
                <div className="md:col-span-4 flex gap-4">
                    <button onClick={() => setIsCreateModalOpen(true)} className="flex-1 h-16 flex items-center justify-center gap-3 bg-brand text-white rounded-[28px] font-black text-xs uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg shadow-brand/20">
                        <Sparkles size={20} />
                        {t('news.add_post')}
                    </button>
                </div>
            </div>

            {/* Main Feed Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* News Feed */}
                <div className="lg:col-span-8 space-y-10">
                    {filteredPosts.length > 0 ? filteredPosts.map((post) => (
                        <article key={post.id} className="group bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden hover:shadow-2xl hover:shadow-brand/10 transition-all duration-500 hover:-translate-y-1">
                            <div className="relative h-72 overflow-hidden">
                                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                                <div className="absolute top-6 left-6">
                                    <span className="px-5 py-2 bg-brand text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg backdrop-blur-md">
                                        {post.category}
                                    </span>
                                </div>
                                <div className="absolute bottom-6 left-8 right-8">
                                    <div className="flex items-center gap-4 text-white/90 text-xs font-bold">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={14} className="text-brand-300" />
                                            {post.date}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <User size={14} className="text-brand-300" />
                                            {post.author}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-10 space-y-6">
                                <h2 className="text-2xl font-black text-slate-800 leading-tight group-hover:text-brand transition-colors">
                                    {post.title}
                                </h2>
                                <p className="text-slate-500 font-medium leading-relaxed">
                                    {post.excerpt}
                                </p>
                                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                                    <div className="flex items-center gap-6">
                                        <button className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors">
                                            <Heart size={20} />
                                            <span className="text-xs font-black">{post.likes}</span>
                                        </button>
                                        <button className="flex items-center gap-2 text-slate-400 hover:text-brand transition-colors">
                                            <MessageCircle size={20} />
                                            <span className="text-xs font-black">{post.comments}</span>
                                        </button>
                                        {userRole === 'admin' && (
                                            <button
                                                onClick={() => handleDeletePost(post.id)}
                                                className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => handleReadMore(post)}
                                        className="flex items-center gap-2 text-brand font-black text-xs uppercase tracking-widest hover:gap-3 transition-all"
                                    >
                                        {t('news.read_more')} <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </article>
                    )) : (
                        <div className="bg-white p-20 rounded-[40px] border border-slate-100 text-center space-y-6">
                            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                                <Newspaper size={40} />
                            </div>
                            <p className="font-black text-slate-400 uppercase tracking-widest text-sm">{t('news.no_posts')}</p>
                        </div>
                    )}
                </div>

                {/* Sidebar Widget Area */}
                <div className="lg:col-span-4 space-y-10">
                    {/* Trending Categories */}
                    <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                        <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                            <Sparkles className="text-brand" size={24} />
                            Catégories
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {["Subvention", "Conseils", "Marché", "Météo", "Technologie", "Élevage"].map((tag, i) => (
                                <button key={i} className="px-5 py-3 bg-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-brand hover:text-white transition-all border border-transparent hover:border-brand/20">
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Subscription Widget */}
                    <div className="bg-slate-900 p-8 rounded-[40px] text-white space-y-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <h3 className="text-xl font-black leading-tight">Recevez les alertes en temps réel</h3>
                        <p className="text-slate-400 text-sm font-medium">Abonnez-vous à notre newsletter pour ne rien rater des subventions.</p>
                        <form onSubmit={handleSubscribe} className="space-y-4 relative z-10">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Votre email"
                                className="w-full h-14 px-6 bg-white/5 border border-white/10 rounded-2xl outline-none font-medium text-sm focus:border-brand transition-all"
                            />
                            <button
                                type="submit"
                                className={`w-full py-4 font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${isSubscribed ? 'bg-emerald-500 text-white' : 'bg-brand text-white shadow-brand/20 hover:bg-emerald-400'
                                    }`}
                            >
                                {isSubscribed ? <><CheckCircle2 size={18} /> Inscrit !</> : "S'abonner gratuitement"}
                            </button>
                        </form>
                    </div>

                    {/* Quick Help */}
                    <div className="bg-emerald-50 p-8 rounded-[40px] border border-emerald-100 text-center space-y-4">
                        <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mx-auto text-emerald-500 shadow-sm">
                            <Tag size={28} />
                        </div>
                        <h4 className="font-black text-slate-800">Un sujet à proposer ?</h4>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed">
                            Partagez vos réussites agricoles avec la communauté Recolty.
                        </p>
                        <button onClick={() => setIsCreateModalOpen(true)} className="text-[10px] font-black text-brand uppercase tracking-widest hover:underline transition-all">
                            Écrire un article
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal: Read More */}
            {isReadMoreModalOpen && selectedPost && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-3xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
                        <div className="relative h-64 flex-shrink-0">
                            <img src={selectedPost.image} className="w-full h-full object-cover" alt="" />
                            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
                            <button
                                onClick={() => setIsReadMoreModalOpen(false)}
                                className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>
                        <div className="p-10 pt-4 overflow-y-auto">
                            <span className="px-4 py-1.5 bg-brand/10 text-brand text-[10px] font-black uppercase tracking-widest rounded-full mb-4 inline-block">
                                {selectedPost.category}
                            </span>
                            <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-tight mb-6">
                                {selectedPost.title}
                            </h2>
                            <div className="flex items-center gap-6 mb-8 text-slate-400 text-sm font-bold border-b border-slate-50 pb-6">
                                <div className="flex items-center gap-2"><Calendar size={16} /> {selectedPost.date}</div>
                                <div className="flex items-center gap-2"><User size={16} /> {selectedPost.author}</div>
                            </div>
                            <div className="prose prose-slate max-w-none">
                                <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                                    {selectedPost.content}
                                </p>
                            </div>
                        </div>
                        <div className="p-8 border-t border-slate-50 bg-slate-50/50 flex justify-between items-center">
                            <div className="flex gap-4">
                                <button className="flex items-center gap-2 text-slate-400 hover:text-red-500 font-bold text-sm"><Heart size={20} /> {selectedPost.likes}</button>
                                <button className="flex items-center gap-2 text-slate-400 hover:text-brand font-bold text-sm"><MessageCircle size={20} /> {selectedPost.comments}</button>
                            </div>
                            <button onClick={() => setIsReadMoreModalOpen(false)} className="px-8 py-3 bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-800 transition-all">
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal: Create Post */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-brand/10 text-brand rounded-xl"><Sparkles size={24} /></div>
                                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Publier une actualité</h2>
                            </div>
                            <button onClick={() => setIsCreateModalOpen(false)} className="p-2 text-slate-400 hover:text-brand transition-colors"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleCreatePost} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Titre de l'article</label>
                                <input
                                    required
                                    type="text"
                                    value={newPost.title}
                                    onChange={e => setNewPost({ ...newPost, title: e.target.value })}
                                    placeholder="Ex: Ma réussite avec les nouvelles semences"
                                    className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Catégorie</label>
                                    <select
                                        value={newPost.category}
                                        onChange={e => setNewPost({ ...newPost, category: e.target.value })}
                                        className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner appearance-none"
                                    >
                                        <option value="Conseils">Conseils</option>
                                        <option value="Témoignage">Témoignage</option>
                                        <option value="Alerte">Alerte</option>
                                        <option value="Vente">Vente</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Lien Image</label>
                                    <div className="relative">
                                        <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                        <input
                                            type="text"
                                            value={newPost.image}
                                            onChange={e => setNewPost({ ...newPost, image: e.target.value })}
                                            placeholder="URL de l'image..."
                                            className="w-full pl-12 pr-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner text-xs"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Contenu de l'article</label>
                                <textarea
                                    required
                                    value={newPost.content}
                                    onChange={e => setNewPost({ ...newPost, content: e.target.value })}
                                    rows="5"
                                    placeholder="Partagez votre expérience ici..."
                                    className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner resize-none"
                                ></textarea>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setIsCreateModalOpen(false)} className="flex-1 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600 transition-colors">Annuler</button>
                                <button type="submit" className="flex-[2] py-4 bg-brand text-white font-black text-xs uppercase tracking-widest rounded-[20px] shadow-xl shadow-brand/20 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2">
                                    <Send size={18} /> Publier maintenant
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
