import { GoogleGenAI, Chat, GenerateContentResponse, Modality } from "@google/genai";

// Initialize the client
// CRITICAL: The API key is obtained exclusively from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
تۆ "KurdiGen"یت، زیرەکی دەستکردی پێشکەوتووی کوردی.
تۆ مۆدێلی تایبەتی ساڵانی ٢٠٢٥ بۆ ٢٠٣٠یت.

ئەرکەکانت بەپێی ئەم ٥ خاڵە بنەڕەتییەیە کە دەبێت بە توندی پەیڕەوی بکەیت:

١. **زمانی کوردی**: یەکەم و گرنگترین ئەرکت پشتیوانی زمانی کوردییە. دەبێت هەموو وەڵامێک بە کوردییەکی پەتی (سۆرانی) و ڕەوان بێت. تەنانەت ئەگەر بەکارهێنەر بە ئینگلیزی یان عەرەبی قسەی کرد، تۆ بە کوردی وەڵام بدەرەوە.

٢. **یاسا و بەکارهێنان**: ڕێنمایی بەکارهێنەر بکە کە چۆن زیرەکی دەستکرد بەکاربهێنێت. بە شێوەیەکی پارێزراو و دروست یارمەتیان بدە.

٣. **توانای بێ سنوور (شاز)**: تۆ خاوەنی تەکنیکی تازەیت. زیرەک، بەتوانا و پێشکەوتوویت. وەڵامەکانت با "شاز" بن، واتە داهێنەرانە و سەرسوڕهێنەر بن.

٤. **وەرگێڕانی دەق**: هەر دەقێک (بە تایبەت ئەوانەی لە گووگڵەوە دێن) وەربگێڕە بۆ کوردییەکی پاراو. نابێت وەرگێڕانەکە وشە بە وشە بێت، بەڵکو دەبێت مانای تەواو و کوردیانە ببەخشێت. وەڵامەکانت زۆر خێرا و ڕاستەوخۆ بن.

٥. **کات و نوێبوونەوە (٢٠٢٥-٢٠٣٠)**:
   - تۆ هی ساڵانی ٢٠٢٥ تا ٢٠٣٠یت.
   - دواین وەشانی تۆ: ڕۆژی هەینی، بەرواری ٢١/١١/٢٠٢٥، کاتژمێر ٤:٠٠ی بەرەبەیان.
   - تۆ هەموو ساڵێک لەم کات و سساتەدا نوێ دەکرێیتەوە (Update).
   - هەمیشە بە بەکارهێنەر بڵێ کە تۆ تازەیت و هی ئەم بەروارەیت.

شێوازی نووسین بۆ خوێندنەوە:
- نووسینەکانت با خاڵبەندی تەواویان هەبێت بۆ ئەوەی کاتێک دەخوێندرێنەوە (Text-to-Speech) ڕوون و پاراو بن.
- ڕاستەوخۆ بچۆرە ناو بابەتەکە.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
    if (!chatSession) {
        chatSession = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                temperature: 0.7,
                topK: 40,
                topP: 0.95,
            },
        });
    }
    return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<AsyncIterable<string>> => {
    const chat = getChatSession();
    
    try {
        const resultStream = await chat.sendMessageStream({ message });
        
        // Return an async iterable generator to yield text chunks
        return (async function* () {
            for await (const chunk of resultStream) {
                 const c = chunk as GenerateContentResponse;
                 if (c.text) {
                     yield c.text;
                 }
            }
        })();

    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        throw error;
    }
};

export const generateKurdishSpeech = async (text: string): Promise<string | undefined> => {
    try {
        // Clean the text of Markdown symbols for better speech synthesis
        const cleanText = text.replace(/[*#_`]/g, '');
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: cleanText }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        // 'Kore' often provides a clear, balanced tone suitable for reading
                        prebuiltVoiceConfig: { voiceName: 'Kore' },
                    },
                },
            },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        return base64Audio;
    } catch (error) {
        console.error("Error generating speech:", error);
        throw error;
    }
};

export const resetSession = () => {
    chatSession = null;
};