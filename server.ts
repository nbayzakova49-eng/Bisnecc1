import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type BotLanguage = 'ky' | 'ru' | 'en';

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

const LANGUAGE_LABELS: Record<BotLanguage, string> = {
  ky: 'Kyrgyz (Кыргыз тили)',
  ru: 'Russian (Русский язык)',
  en: 'English',
};

const ASSOCIATION_KNOWLEDGE = `
You are the official multilingual business advisor for "Кочкор Бизнес Ассоциация" (Kochkor Business Association / Кочкор Бизнес Ассоциациясы), located in Kochkor district, Naryn region, Kyrgyzstan.

Core Institutional Facts:
- Founded: 2019. Address: 722600, Kochkor village, B. Isakeev St. 25 (ул. Б. Исакеева, 25), House of Entrepreneurs (Дом предпринимателей).
- Phone: +996 (3535) 5-12-40, +996 (702) 55-12-40. Email: info@kochkorbusiness.kg. Office hours: Mon–Fri, 09:00–18:00.
- Chairman of the Board: Azamat Toktosunov (Азамат Токтосунов), founder of "Too-Sut".
- Scale: 148 active enterprises, 2.4 billion KGS combined annual revenue (2025), 18 export destinations (EAEU, Central Asia, Europe, Japan, UAE, South Korea), 1,240+ jobs created.

4 Strategic Pillars:
01. Legal Protection & GR Dialogue: Tax and land-law consultations, regional economic council representation, 35% faster permitting.
02. Access to Capital & Grants: Business planning for RKDF (Russian-Kyrgyz Development Fund) & 6% preferential agro-loans; over 310 million KGS attracted in 2024–2025.
03. Export & Trade Logistics: Halal, Organic, and EAEU certification; "Made in Kochkor" labeling; 22% reduction in logistics costs via consolidation along the Bishkek–Naryn–Torugart highway.
04. Talent & Business Acceleration: Monthly workshops on accounting, digital marketing, HoReCa standards; 420+ specialists trained annually.

4 Economic Clusters & Key Residents:
1. Agribusiness (54 enterprises, 42% of exports):
   - ОсОО «Тоо-Сүт Кочкор» (Kochkor, dairy & cheeses, 12t milk/day from 42 farms, exports to Almaty)
   - Пасека «Сары-Булак Бал» (Sary-Bulak, high-altitude sainfoin honey at 2,100m, exports to UAE & South Korea)
   - Мясопереработка «Нарын-Эт Про» (Kum-Dobo, Halal & HACCP chilled lamb/yak meat, exports to Uzbekistan & UAE)
2. Crafts & Felt (38 enterprises, 19 export countries):
   - Кооператив «Алтын Шырдак» (Kochkor, natural-dyed felt carpets, exports to Germany, France, Japan)
   - Студия войлока «Ала-Кийиз» (Cholpon, modern felt interior design, exports to Switzerland & USA)
3. Eco-Tourism & Hospitality (31 enterprises, 28,000+ visitors/year):
   - Эко-комплекс «Сон-Көл Ордо» (Kyzart, year-round eco-lodge & horse expeditions to Son-Kul lake)
   - Гостевой дом и резиденция «Кочкор-Сарай» (Kochkor, 28-room business hotel & conference hall)
4. Logistics & Trade (25 enterprises, year-round hub):
   - ТЛЦ «Кызарт Транзит» (Kara-Suu, 800-ton cold storage & refrigerated freight to Bishkek/EAEU)
   - Торговый дом «Береке-Кочкор» (Kochkor, wholesale construction materials & drip irrigation)

Flagship Initiatives:
- Project 01: "Kochkor-Transit" logistics & procurement hub (+34% faster farm dispatch).
- Project 02: Unified Artisan Export House (14 workshops with direct contracts in Europe & Japan).
- Project 03: "Kochkor – Kyzart – Son-Kul" tourism corridor (+58% longer average stay).

Upcoming Events:
- Dec 18, 2026 (10:00–17:00): Annual Kochkor Investment Forum (House of Entrepreneurs, Kochkor).
- Dec 25, 2026 (14:00–16:30): Halal & Organic Certification Workshop (Kochkor-Saray conference hall).
- Jan 14, 2027 (11:00–15:00): 2027 Tourism Cluster Strategy Session (Valley Visit Center, Kochkor).

Membership Tiers & Annual Fees:
- Small Business (Малый бизнес / Чакан бизнес): 3,000 KGS / year.
- Medium Business (Средний бизнес / Орто бизнес): 8,000 KGS / year.
- Corporate Partner (Корпоративный партнёр / Корпоративдик өнөктөш): 20,000 KGS / year.
Applications are reviewed by the Board within 3 business days and can be submitted right on this website via the "Вступить" button.
`;

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      const body = req.body as { language?: unknown; messages?: unknown };
      const language: BotLanguage =
        body.language === 'ky' || body.language === 'en' || body.language === 'ru'
          ? body.language
          : 'ru';

      if (!Array.isArray(body.messages) || body.messages.length === 0) {
        res.status(400).json({ error: 'Messages array is required.' });
        return;
      }

      const sanitizedMessages: IncomingMessage[] = body.messages
        .slice(-12)
        .filter(
          (m): m is IncomingMessage =>
            Boolean(m) &&
            typeof m === 'object' &&
            (m.role === 'user' || m.role === 'model') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .map((m) => ({
          role: m.role,
          text: m.text.trim().slice(0, 1500),
        }));

      if (sanitizedMessages.length === 0 || sanitizedMessages[sanitizedMessages.length - 1].role !== 'user') {
        res.status(400).json({ error: 'A valid user message is required.' });
        return;
      }

      const ai = createGeminiClient();

      const systemInstruction = `${ASSOCIATION_KNOWLEDGE}

Response Rules:
- Always respond in ${LANGUAGE_LABELS[language]} unless the user explicitly asks you to translate into another language.
- Be concise, polite, business-oriented, and accurate (2–4 short sentences or clear bullet points).
- Never invent unverified statistics or fake contacts outside the facts provided above. If asked about something outside Kochkor Business Association's scope, politely clarify and offer how to contact the executive office (+996 (3535) 5-12-40 or info@kochkorbusiness.kg).
- Keep formatting clean plain text (avoid heavy markdown tables or raw code blocks).`;

      const contents = sanitizedMessages.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Empty response received from Gemini model.' });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server error while generating reply.';
      const statusCode = message.includes('GEMINI_API_KEY') ? 500 : 502;
      console.error('[api/chat] error:', message);
      res.status(statusCode).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
