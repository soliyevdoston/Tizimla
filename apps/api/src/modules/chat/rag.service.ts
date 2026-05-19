import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { OpenAIService } from '../../integrations/openai/openai.service';

type KnowledgeDoc = {
  id: string;
  title: string;
  text: string;
  embedding?: number[];
};

/**
 * Xotirada RAG do'koni. Embeddinglar boot paytida hisoblanadi (OpenAI sozlangan bo'lsa)
 * va so'rovlar kosinusiy o'xshashlik bo'yicha eng mos top-K hujjatlarni tanlaydi.
 * Production miqyosi uchun Pinecone yoki pgvectorga almashtirib qo'ying — interfeysi bir xil.
 */
@Injectable()
export class RagService implements OnModuleInit {
  private readonly logger = new Logger(RagService.name);
  private docs: KnowledgeDoc[] = [];
  private ready = false;

  constructor(private readonly openai: OpenAIService) {}

  async onModuleInit() {
    this.docs = this.seedDocs();
    if (!this.openai.isReady()) {
      this.logger.warn('RAG idle — OpenAI not configured, falling back to text search');
      return;
    }
    try {
      for (const doc of this.docs) {
        doc.embedding = await this.openai.embed(`${doc.title}\n\n${doc.text}`);
      }
      this.ready = true;
      this.logger.log(`RAG indexed ${this.docs.length} docs`);
    } catch (err) {
      this.logger.error('RAG embedding failed — using text fallback', err as Error);
    }
  }

  async query(question: string, topK = 4): Promise<KnowledgeDoc[]> {
    if (this.ready) {
      const qv = await this.openai.embed(question);
      return this.docs
        .map((d) => ({ d, score: cosine(qv, d.embedding ?? []) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, topK)
        .map((x) => x.d);
    }
    // Zaxira variant — oddiy so'zlar mosligi
    const q = question.toLowerCase();
    return this.docs
      .map((d) => ({ d, score: overlap(q, `${d.title} ${d.text}`.toLowerCase()) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK)
      .map((x) => x.d);
  }

  private seedDocs(): KnowledgeDoc[] {
    return [
      {
        id: 'about',
        title: 'Tizimla — kompaniya haqida',
        text: "Tizimla — O'zbekistondagi raqamli studiya. Biznes va muassasalarni avtomatlashtirilgan ekotizimga aylantiramiz. Toshkentdamiz, 2021-yildan beri ishlaymiz. Maktab, oshxona, do'kon, mobil, web — har biri uchun tizim quramiz.",
      },
      {
        id: 'pricing',
        title: 'Narxlar',
        text: "Landing sayt — $500 dan. Web ilova — $3,000 dan. Mobil ilova — $5,000 dan. Maxsus ERP/CRM — $10,000 dan. Restoran tizimi — $3,000 dan, do'kon avtomatlashtirish — $2,500 dan, ta'lim platformasi — $4,000 dan. Aniq narx loyiha tafsilotlariga bog'liq.",
      },
      {
        id: 'timeline',
        title: "Loyiha qancha vaqt oladi",
        text: "Murakkabligiga qarab 1 oydan 6 oygacha. MVP — 4-8 hafta. Web sayt — 2 hafta dan 2 oygacha. Mobil ilova — 3-6 oy. ERP tizimi — 4-8 oy. Restoran tizimi — 2-4 oy.",
      },
      {
        id: 'process',
        title: 'Ish jarayoni',
        text: '5 qadam: 1) Tahlil (3-5 kun), 2) Dizayn (7-14 kun), 3) Ishlab chiqish (30-90 kun), 4) Joriy qilish (7-14 kun), 5) Qo\'llab-quvvatlash (doimiy). Har bosqichda mijoz to\'liq xabardor.',
      },
      {
        id: 'tech',
        title: 'Texnologiyalar',
        text: 'Frontend: Next.js, React, Tailwind, TypeScript. Backend: NestJS, Node.js, Python. Database: PostgreSQL, MongoDB, Redis. Mobile: Flutter, Swift, Kotlin. Cloud: AWS, Cloudflare.',
      },
      {
        id: 'support',
        title: 'Texnik yordam va shartlar',
        text: '3 oy bepul yordam (bug-fix). Keyin oylik abonement (loyiha narxining 5-15%). To\'liq to\'lov amalga oshirilgandan keyin manba kodi (source code) mijozga topshiriladi. NDA (maxfiylik shartnomasi) imzolanadi. Bosqichli to\'lov ham mumkin (30% / 40% / 30%).',
      },
      {
        id: 'contact',
        title: 'Aloqa',
        text: "Email: hello@tizimla.uz. Telefon: +998 90 123 45 67. Manzil: Toshkent shahri, Mirzo Ulug'bek tumani. Ish vaqti: Du-Ju 09:00-18:00 (UTC+5). Telegram: t.me/tizimla.",
      },
      {
        id: 'restaurant',
        title: 'Oshxona/Restoran tizimi',
        text: 'POS kassa terminali, ofitsiant mobil ilovasi, oshpaz ekrani (KDS), ombor boshqaruvi, online buyurtma va delivery, hisobot va analitika. Tech: Next.js + NestJS + Postgres + React Native. Narx — $3,000 dan, davomiyligi 2-4 oy.',
      },
      {
        id: 'shop',
        title: "Do'kon avtomatlashtirish",
        text: 'POS + skaner, ombor + barcode, sodiqlik kartalari, markaziy dashboard, mijozlar bazasi (CRM), hisobot va prognoz. Bir filialdan tarmoq darajasigacha. Narx — $2,500 dan, davomiyligi 2-3 oy.',
      },
      {
        id: 'school',
        title: "Ta'lim platformasi",
        text: "Maktab, kollej, o'quv markazlari uchun. Web platforma + ota-ona mobil ilovasi. O'quvchi profili, dars jadvali, davomat va baholash, to'lov integratsiyasi, hisobotlar. Narx — $4,000 dan, davomiyligi 3-5 oy.",
      },
    ];
  }
}

function cosine(a: number[], b: number[]): number {
  if (!a.length || !b.length || a.length !== b.length) return 0;
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i]! * b[i]!;
    na += a[i]! * a[i]!;
    nb += b[i]! * b[i]!;
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb);
  return denom === 0 ? 0 : dot / denom;
}

function overlap(query: string, doc: string): number {
  const qTokens = new Set(query.split(/\s+/).filter((w) => w.length > 2));
  const dTokens = doc.split(/\s+/);
  let hits = 0;
  for (const w of dTokens) if (qTokens.has(w)) hits++;
  return hits;
}
