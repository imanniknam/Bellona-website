import type { Answer } from "../spokes";
import type { Locale } from "../types";

/**
 * "What took the most care?" (SEO-GUIDELINE v2, 5-1): one more section per case study, listing what each project
 * had to get right and why. Like projects-extra.ts it only restates facts already in content/work.ts and the
 * screenshots; there are no figures, results or quotes here.
 */
type Care = Record<string, Record<Locale, Answer[]>>;

const p = (text: string) => ({ kind: "p" as const, text });
const steps = (items: string[]) => ({ kind: "steps" as const, items });

export const care: Care = {
  "exam-abad": {
    fa: [
      {
        q: "در اگزم آباد بیش از همه روی چه چیزی وسواس داریم؟",
        a: "اینکه هیچ پاسخی گم نشود. داوطلبی که صد دقیقه وقت گذاشته، نباید به خاطر قطعی اینترنت یا بسته شدن اتفاقی صفحه نتیجه‌اش را از دست بدهد.",
        details: [steps(["ذخیره‌ی هر پاسخ روی سرور", "صف آفلاین برای زمان قطعی", "زمان‌سنج واحد از سمت سرور"])],
      },
    ],
    en: [
      {
        q: "What gets the most care on Exam Abad?",
        a: "That no answer is ever lost. A candidate who has spent a hundred minutes should not lose the result to a dropped connection or an accidentally closed page.",
        details: [steps(["Every answer saved on the server", "An offline queue while the connection is down", "One timer, kept by the server"])],
      },
    ],
  },
  "imat-quiz-arena": {
    fa: [
      {
        q: "در ربات مسابقه بیش از همه روی چه چیزی وسواس داریم؟",
        a: "انصاف بازی. اگر بازیکنی حس کند سرعت اینترنت دیگری یا یک ترفند ساده نتیجه را عوض کرده، دیگر برنمی‌گردد. برای همین زمان، امتیاز و پاسخ درست همه در اختیار سرور است.",
        details: [
          steps(["زمان‌گیری سمت سرور", "پنهان ماندن پاسخ تا بسته شدن سؤال", "دکمه‌های امضاشده و ثبت فقط یک پاسخ برای هر نفر"]),
          p("دومین دغدغه خوانایی است. فرمول شیمی و جدول ژنتیک در متن ساده‌ی پیام‌رسان به هم می‌ریزد، برای همین سؤال‌ها به تصویر تبدیل می‌شوند و روی هر گوشی یک‌شکل دیده می‌شوند."),
        ],
      },
    ],
    en: [
      {
        q: "What gets the most care on the quiz bot?",
        a: "Fairness. A player who feels that someone else's connection or a simple trick changed the result will not come back, so time, score and the correct answer all stay with the server.",
        details: [
          steps(["Server-side timing", "The answer stays hidden until the question closes", "Signed buttons and one answer per player"]),
          p("The second concern is readability. Chemical formulas and genetics tables break apart in plain messenger text, so questions are rendered as images and look the same on every phone."),
        ],
      },
    ],
  },
  codechee: {
    fa: [
      {
        q: "در کدچی بیش از همه روی چه چیزی وسواس داشتیم؟",
        a: "سه چیز باید درست از آب درمی‌آمد: مرحله‌بندی دوره‌ها، حس بازی در تمرین‌ها و حساب کاربری دانش‌آموز. اگر یکی لنگ می‌زد، پلتفرم به یک سایت آموزشی معمولی تبدیل می‌شد.",
        details: [steps(["مسیرهای یادگیری با مرحله‌های روشن", "بازی، آزمونک و اتاق فرار برای تمرین", "حساب کاربری دانش‌آموز با پیگیری پیشرفت"])],
      },
    ],
    en: [
      {
        q: "What took the most care on Codechee?",
        a: "Three things had to come out right: leveled courses, a sense of play in the exercises, and the student account. If any one were weak, the platform would turn into an ordinary education site.",
        details: [steps(["Learning paths with clear levels", "Gameplay, quizzes and an escape room for practice", "A student account that tracks progress"])],
      },
    ],
  },
  konjed: {
    fa: [
      {
        q: "در کنجد بیش از همه روی چه چیزی وسواس داشتیم؟",
        a: "اینکه همه‌جا حس بازی بدهد. از ورودی سینمایی تا بخش بازی، از مأموریت‌ها تا ویترین پروژه‌ها، هر بخش باید ادامه‌ی همان دنیای تصویرسازی‌شده به نظر می‌رسید، نه صفحه‌ای جدا.",
        details: [
          steps(["ورودی سینمایی در دنیای بازی", "بخش بازی با مینی‌گیم‌های مهارتی", "مأموریت، امتیاز و دستاورد", "مدرسه‌ی مهارت و ویترین پروژه‌ها"]),
          p("وقتی ساختار یکدست باشد، نوجوان مرز بازی و یادگیری را حس نمی‌کند؛ و کنجد دقیقاً همین را می‌خواست. برای همین مأموریت‌ها و امتیازها فقط تزئین نیستند؛ همان راهی‌اند که پیشرفت را به نوجوان نشان می‌دهند و او را به قدم بعدی می‌برند، چه روی گوشی باشد چه روی کامپیوتر."),
        ],
      },
    ],
    en: [
      {
        q: "What took the most care on Konjed?",
        a: "Keeping the feeling of play in every section. From the cinematic entrance to the arcade, from missions to the project showcase, each part had to read as a continuation of the same illustrated world, not a separate page.",
        details: [
          steps(["A cinematic entrance in a game world", "An arcade of skill-based mini-games", "Missions, points and achievements", "A skill school and a showcase of projects"]),
          p("When the structure is consistent, a teenager does not feel the line between playing and learning, which is exactly what Konjed set out to do."),
        ],
      },
    ],
  },
  "nira-perfume": {
    fa: [
      {
        q: "در سایت نیرا بیش از همه روی چه چیزی وسواس داشتیم؟",
        a: "نشان دادن دو کار متفاوت نیرا در یک سایت آرام: فروش عطر اصل و ساخت عطر اختصاصی برای شرکت‌ها. هر کدام باید جای خودش را داشته باشد و هیچ‌کدام شلوغ نشود.",
        details: [
          steps(["ویترین مجموعه‌ی نیرا", "بخش ساخت عطر سازمانی", "گالری و آرشیو", "جست‌وجوی محصول و سبد خرید"]),
          p("ساختار ساده را انتخاب کردیم، چون حس لوکس از فضای خالی می‌آید، نه از تعداد اجزا."),
        ],
      },
    ],
    en: [
      {
        q: "What took the most care on the Nira site?",
        a: "Showing Nira's two different jobs on one calm site: selling original fragrances and creating custom scents for companies. Each has to have its own place and neither can feel crowded.",
        details: [
          steps(["A storefront for the Nira collection", "A section on custom corporate perfumes", "Gallery and archive pages", "Product search and a shopping cart"]),
          p("The simple structure was chosen because a luxury feel comes from white space, not from the number of elements."),
        ],
      },
    ],
  },
  "mojasame-saidi": {
    fa: [
      {
        q: "در فروشگاه سعیدی بیش از همه روی چه چیزی وسواس داشتیم؟",
        a: "اینکه اثر دست‌ساز روی موبایل لوکس دیده شود و در جست‌وجو پیدا شود. همه‌ی تصمیم‌ها، از ساختار دسته‌بندی تا سبد خرید، برای همین دو هدف گرفته شد.",
        details: [steps(["فروشگاه موبایل‌محور و سئومحور", "سبد خرید پایدار با مرز روشن میان کاربر مهمان و واردشده", "فرم‌های مسیر خرید با بررسی خودکار ورودی‌ها", "لایه‌ی داده با Prisma و PostgreSQL"])],
      },
    ],
    en: [
      {
        q: "What took the most care on the Mojasame Saidi store?",
        a: "Making a handmade piece look premium on a phone and be found in search. The decisions, from the category structure to the cart, were taken for those two goals.",
        details: [steps(["A mobile-first, SEO-focused store", "A persistent cart with clear authentication boundaries", "Validated forms through checkout", "A data layer with Prisma and PostgreSQL"])],
      },
    ],
  },
};
