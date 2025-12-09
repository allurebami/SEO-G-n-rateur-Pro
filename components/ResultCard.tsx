import React, { useState } from 'react';
import { SeoData } from '../types';
import { Copy, Check, Globe, Tag, Key, FileText, List, Linkedin } from 'lucide-react';

interface ResultCardProps {
  data: SeoData;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [metaLength, setMetaLength] = useState<'short' | 'medium' | 'long'>('medium');

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const currentMeta = data.metaDescription[metaLength];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Main Keyword & Slug Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-2 text-brand-600 font-medium">
            <Key className="w-4 h-4" />
            <h3>Expression Clé Principale</h3>
          </div>
          <div className="text-lg font-bold text-slate-800">{data.mainKeyword}</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-2">
             <div className="flex items-center gap-2 text-brand-600 font-medium">
                <Globe className="w-4 h-4" />
                <h3>Slug URL</h3>
             </div>
             <button 
                onClick={() => copyToClipboard(data.slug, 'slug')}
                className="text-slate-400 hover:text-brand-600 transition-colors"
                title="Copier"
             >
                {copiedField === 'slug' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
             </button>
          </div>
          <div className="font-mono text-sm bg-slate-50 p-2 rounded border border-slate-100 text-slate-700 break-all">
            /{data.slug}
          </div>
        </div>
      </div>

      {/* Meta Description */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-brand-500">
         <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-2 text-brand-600 font-medium">
              <FileText className="w-5 h-5" />
              <h3>Méta Description</h3>
            </div>
            
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
                {(['short', 'medium', 'long'] as const).map((len) => (
                    <button
                        key={len}
                        onClick={() => setMetaLength(len)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                            metaLength === len 
                            ? 'bg-white text-brand-600 shadow-sm' 
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        {len === 'short' ? 'Courte' : len === 'medium' ? 'Moyenne' : 'Longue'}
                    </button>
                ))}
            </div>
         </div>
         
         <p className="text-slate-700 leading-relaxed text-lg mb-3 min-h-[4rem]">
            {currentMeta}
         </p>

         <div className="flex items-center justify-between text-sm border-t border-slate-100 pt-3">
             <span className={`font-medium px-2 py-1 rounded transition-colors ${
                  currentMeta.length >= 140 && currentMeta.length <= 160 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-slate-100 text-slate-600'
               }`}>
                  {currentMeta.length} caractères
             </span>
             <button 
                onClick={() => copyToClipboard(currentMeta, 'meta')}
                className="flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium transition-colors"
             >
                {copiedField === 'meta' ? (
                    <>
                        <Check className="w-4 h-4" /> Copié
                    </>
                ) : (
                    <>
                        <Copy className="w-4 h-4" /> Copier
                    </>
                )}
             </button>
         </div>
      </div>

      {/* Subtitles & Tags Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Subtitles */}
         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-4 text-brand-600 font-medium">
               <List className="w-5 h-5" />
               <h3>Suggestions de Sous-titres (H2/H3)</h3>
            </div>
            <ul className="space-y-2">
               {data.subtitles.map((sub, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-700">
                     <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0"></span>
                     <span>{sub}</span>
                  </li>
               ))}
            </ul>
         </div>

         {/* Tags */}
         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-4 text-brand-600 font-medium">
               <Tag className="w-5 h-5" />
               <h3>Étiquettes (Tags)</h3>
            </div>
            <div className="flex flex-wrap gap-2">
               {data.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium border border-slate-200">
                     #{tag}
                  </span>
               ))}
            </div>
         </div>
      </div>

      {/* LinkedIn Post Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-[#0077b5] p-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2 font-semibold">
            <Linkedin className="w-5 h-5" />
            <h3>Post LinkedIn Optimisé</h3>
          </div>
          <button 
              onClick={() => copyToClipboard(data.linkedinPost, 'linkedin')}
              className="text-white/90 hover:text-white transition-colors bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2"
              title="Copier le post"
           >
              {copiedField === 'linkedin' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedField === 'linkedin' ? 'Copié' : 'Copier'}</span>
           </button>
        </div>
        <div className="p-6 bg-slate-50">
           <div className="whitespace-pre-wrap text-slate-800 leading-relaxed font-sans text-base">
              {data.linkedinPost}
           </div>
        </div>
      </div>

    </div>
  );
};

export default ResultCard;