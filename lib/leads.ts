// حفظ عملاء نموذج "اطلب عرض" — Prisma عند توفر قاعدة البيانات، ومخزن ذاكرة
// للتطوير فقط. في الإنتاج بلا DATABASE_URL يفشل الحفظ بصوت عالٍ بدل أن يبتلع
// الطلب: مصفوفة الذاكرة تتبخر مع كل استدعاء serverless، فـ"النجاح" الصامت
// يعني عميلاً ضائعاً والزائر يقرأ «تم استلام طلبك».

import type { LeadInput } from "@/lib/lead-schema";
import { getPrisma } from "@/lib/prisma";

// النوع مشتق من المخطط لا مكرراً عنه: حقل يُضاف في lib/lead-schema.ts كان
// يحتاج تعديلاً يدوياً هنا، وإغفاله يمرّ صامتاً إلى prisma.lead.create.
export type { LeadInput };

export type LeadRecord = LeadInput & {
  id: string;
  status: string;
  createdAt: string;
};

export class LeadStorageUnavailableError extends Error {
  constructor() {
    super("DATABASE_URL غير مضبوط في الإنتاج — لا يمكن حفظ طلب عرض السعر");
    this.name = "LeadStorageUnavailableError";
  }
}

const devLeads: LeadRecord[] = [];

function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

export async function saveLead(input: LeadInput): Promise<LeadRecord> {
  if (!process.env.DATABASE_URL) {
    if (isProduction()) {
      throw new LeadStorageUnavailableError();
    }
    const record: LeadRecord = {
      ...input,
      id: `lead-dev-${devLeads.length + 1}`,
      status: "NEW",
      createdAt: new Date().toISOString(),
    };
    devLeads.push(record);
    console.info(`[lead] captured (dev store): ${record.id}`);
    return record;
  }

  const created = await getPrisma().lead.create({ data: input });
  return {
    ...input,
    id: created.id,
    status: created.status,
    createdAt: created.createdAt.toISOString(),
  };
}

/**
 * ترتيب الطلب في ساعته، إجمالاً وبين طلبات الجوال نفسه. العدّ حتى لحظة الطلب لا
 * حتى الآن: دفعة تصل معاً يأخذ كل طلب فيها ترتيبه، فلا تُسكت الدفعة كلها.
 */
export async function countLeadsThisHour(
  lead: Pick<LeadRecord, "phone" | "createdAt">,
): Promise<{ samePhone: number; total: number }> {
  const until = new Date(lead.createdAt);
  const since = new Date(until);
  since.setUTCMinutes(0, 0, 0);

  if (!process.env.DATABASE_URL) {
    const inHour = devLeads.filter((row) => {
      const at = new Date(row.createdAt);
      return at >= since && at <= until;
    });
    return { samePhone: inHour.filter((row) => row.phone === lead.phone).length, total: inHour.length };
  }

  const createdAt = { gte: since, lte: until };
  const [samePhone, total] = await Promise.all([
    getPrisma().lead.count({ where: { phone: lead.phone, createdAt } }),
    getPrisma().lead.count({ where: { createdAt } }),
  ]);
  return { samePhone, total };
}

/** قراءة العملاء المحتملين للوحة الإدارة — الأحدث أولاً. */
export async function listLeads(limit = 100): Promise<LeadRecord[]> {
  if (!process.env.DATABASE_URL) {
    if (isProduction()) {
      throw new LeadStorageUnavailableError();
    }
    return [...devLeads].reverse().slice(0, limit);
  }

  const rows = await getPrisma().lead.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    company: row.company,
    email: row.email,
    phone: row.phone,
    message: row.message,
    dailyVolume: row.dailyVolume,
    platform: row.platform,
    coverageArea: row.coverageArea,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
  }));
}

/** للتطوير/الاختبار بلا قاعدة بيانات. */
export function devLeadCount(): number {
  return devLeads.length;
}

/** للاختبار فقط. */
export function resetDevLeads(): void {
  devLeads.length = 0;
}
