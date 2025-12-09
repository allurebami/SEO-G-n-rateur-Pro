import React, { useState } from 'react';
import { generateSeoAnalysis } from './services/seoService';
import { SeoData, LoadingState } from './types';
import ResultCard from './components/ResultCard';
import { Sparkles, Eraser, Search, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [content, setContent] = useState('');
  const [result, setResult] = useState<SeoData | null>(null);
  const [loading, setLoading] = useState<LoadingState>({ isLoading: false, message: '' });
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!content.trim()) return;

    setLoading({ isLoading: true, message: 'Analyse de votre contenu en cours...' });
    setError(null);
    setResult(null);

    try {
      // Small artificial delay for UX if the API is too fast, gives user feeling of "thinking"
      const minLoadingTime = new Promise(resolve => setTimeout(resolve, 800));
      const apiCall = generateSeoAnalysis(content);
      
      const [data] = await Promise.all([apiCall, minLoadingTime]);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'analyse. Veuillez vérifier votre clé API ou réessayer plus tard.");
    } finally {
      setLoading({ isLoading: false, message: '' });
    }
  };

  const handleClear = () => {
    setContent('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-600">
            <div className="bg-brand-600 text-white p-2 rounded-lg">
              <Search className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">SEO Générateur Pro</h1>
          </div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Propulsé par Gemini 2.5
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Input Section */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                <label htmlFor="article-content" className="font-semibold text-slate-700">
                  Votre Article
                </label>
                {content && (
                  <button 
                    onClick={handleClear}
                    className="text-xs flex items-center gap-1 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Eraser className="w-3 h-3" />
                    Effacer
                  </button>
                )}
              </div>
              <textarea
                id="article-content"
                className="w-full h-[400px] p-4 text-slate-600 placeholder:text-slate-300 focus:outline-none focus:ring-0 resize-none rounded-b-xl"
                placeholder="Collez le texte de votre article ici..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading.isLoading || !content.trim()}
              className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-white transition-all shadow-md
                ${loading.isLoading || !content.trim() 
                  ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                  : 'bg-brand-600 hover:bg-brand-700 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-sm'
                }`}
            >
              {loading.isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyse en cours...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Générer les recommandations SEO
                </>
              )}
            </button>
            
            {!process.env.API_KEY && (
               <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100 flex gap-2">
                 <AlertCircle className="w-5 h-5 shrink-0" />
                 <span>Attention: La clé API n'est pas configurée. L'application ne fonctionnera pas correctement.</span>
               </div>
            )}
          </div>

          {/* Results Section */}
          <div className="lg:col-span-7">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-center gap-3 animate-in fade-in">
                <AlertCircle className="w-5 h-5" />
                {error}
              </div>
            )}

            {!result && !loading.isLoading && !error && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                <Search className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-lg font-medium text-slate-500">En attente de contenu</p>
                <p className="text-sm">Collez votre article à gauche pour commencer l'analyse.</p>
              </div>
            )}

            {result && <ResultCard data={result} />}
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;