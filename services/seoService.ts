import { GoogleGenAI, Type } from "@google/genai";
import { SeoData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSeoAnalysis = async (content: string): Promise<SeoData> => {
  const modelId = "gemini-2.5-flash"; // Excellent for text analysis and JSON extraction

  const systemInstruction = `
    Tu es un expert SEO et Social Media Manager senior francophone. Ta mission est d'analyser le contenu d'un article fourni et de générer les métadonnées optimales pour le référencement Google, ainsi qu'un post LinkedIn pour le promouvoir.
    
    Règles à suivre :
    1. **Expression clé principale** : Identifie le mot-clé le plus pertinent et recherché.
    2. **Slug** : Crée un slug court, descriptif, sans mots vides (le, la, de, etc.), séparé par des tirets, en minuscules.
    3. **Méta description** : Tu dois générer 3 variantes distinctes :
       - "short": Une version courte (< 140 caractères), concise et directe.
       - "medium": Une version standard (140-160 caractères), optimale pour la SERP Google.
       - "long": Une version plus détaillée (> 160 caractères), pour d'autres usages.
    4. **Sous-titres** : Suggère 3 à 5 sous-titres (H2/H3) pertinents pour structurer ou améliorer l'article.
    5. **Étiquettes (Tags)** : Liste 5 à 8 tags pertinents (entités sémantiques).
    6. **Post LinkedIn** : Rédige un post LinkedIn viral et engageant. Utilise la structure AIDA (Attention, Intérêt, Désir, Action). Utilise des émojis pour aérer le texte. Inclus des puces pour les points clés. Termine par une question ouverte pour l'engagement et un appel à l'action clair (Call To Action) invitant à cliquer sur le lien de l'article (utilise le placeholder "[Lien en commentaire]" ou "[Lien dans la bio]"). Ajoute 3 à 5 hashtags pertinents à la fin.
    
    Réponds uniquement avec du JSON valide correspondant au schéma demandé.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: content,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          mainKeyword: {
            type: Type.STRING,
            description: "L'expression clé principale pour le SEO.",
          },
          slug: {
            type: Type.STRING,
            description: "URL slug optimisé (ex: mon-article-seo).",
          },
          metaDescription: {
            type: Type.OBJECT,
            properties: {
              short: { type: Type.STRING, description: "Version courte (< 140 chars)" },
              medium: { type: Type.STRING, description: "Version standard (140-160 chars)" },
              long: { type: Type.STRING, description: "Version longue (> 160 chars)" }
            },
            required: ["short", "medium", "long"],
            description: "3 variantes de la méta description.",
          },
          subtitles: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Liste de sous-titres suggérés.",
          },
          tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Liste de tags ou étiquettes.",
          },
          linkedinPost: {
            type: Type.STRING,
            description: "Le contenu du post LinkedIn optimisé.",
          }
        },
        required: ["mainKeyword", "slug", "metaDescription", "subtitles", "tags", "linkedinPost"],
      },
    },
  });

  if (!response.text) {
    throw new Error("Aucune réponse générée par l'IA.");
  }

  try {
    return JSON.parse(response.text) as SeoData;
  } catch (e) {
    console.error("Erreur de parsing JSON", e);
    throw new Error("Le format de réponse de l'IA est invalide.");
  }
};