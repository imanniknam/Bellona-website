import { facts, fmt } from "../facts";
import type { Answer } from "../spokes";
import type { Locale } from "../types";
import { care } from "./projects-care";
import { projects } from "../work";
import { extra } from "./projects-extra";

/**
 * Extra case-study sections (SEO-GUIDELINE D10), keyed by project slug: how it was built, what each technology is
 * for, and where to see the same kind of work. Everything stated about a project comes from content/work.ts and
 * content/facts.ts; the "what is X" notes are general descriptions of the tools.
 * TODO(owner): a measurable result and a client quote for every project that has none (marked in content/work.ts).
 */
type More = Record<string, Record<Locale, Answer[]>>;

const re = facts.projects.realEstate;
const sprintFa = fmt.weeks(facts.timelines.automationSprintWeeks, "fa");
const sprintEn = fmt.weeks(facts.timelines.automationSprintWeeks, "en");
const en = (v: number) => fmt.n(v, "en");
const fa = (v: number) => fmt.n(v, "fa");

const askFa = (href: string, label: string): Answer["details"] => [{ kind: "links", items: [{ label, href }, { label: "رزرو بررسی رایگان", href: "/contact" }] }];
const askEn = (href: string, label: string): Answer["details"] => [{ kind: "links", items: [{ label, href }, { label: "Book the free audit", href: "/contact" }] }];

const p = (text: string) => ({ kind: "p" as const, text });
const links = (items: { label: string; href: string }[]) => ({ kind: "links" as const, items });

const raw: More = {
  "ai-real-estate-os": {
    fa: [
      {
        q: "سیستم فروش املاک از چه بخش‌هایی ساخته شده است؟",
        a: `سه بخش اصلی: ${fa(re.n8nWorkflows)} گردش‌کار n8n که کارها را پیش می‌برند (از مدیریت متمرکز خطا تا گزارش روزانه)، یک CRM با ${fa(re.crmTables)} جدول در Baserow برای پروژه‌ها، مخاطبان، کمپین‌ها، تعامل‌ها، کارها و اسناد، و نوشتن محتوا با Claude همراه با ارسال و دریافت ایمیل با SMTP و IMAP.`,
      },
      {
        q: "یک مشتری بالقوه از چه مسیری می‌گذرد؟",
        a: "گردش‌کارها سرمایه‌گذار را پیدا می‌کنند، ارزیابی‌اش می‌کنند و امتیاز می‌دهند، برایش پیام می‌نویسند و می‌فرستند، پاسخ‌ها را مدیریت می‌کنند، پروژه را تحلیل می‌کنند و سند آماده می‌کنند. همه‌ی تعامل‌ها در CRM ثبت می‌شود و گزارش روزانه به دست تیم می‌رسد.",
        details: [
          {
            kind: "steps",
            items: ["پیدا کردن و امتیازدهی سرمایه‌گذارها", "نوشتن و فرستادن پیام با کمک Claude و ایمیل", "مدیریت پاسخ‌ها", "تحلیل پروژه و ساخت سند در Google Drive", "ثبت همه‌چیز در CRM و گزارش روزانه"],
          },
        ],
      },
      {
        q: "هر فناوری چه نقشی دارد؟",
        a: "n8n ابزار ساخت گردش‌کار خودکار است و Baserow پایگاه داده‌ای جدولی برای CRM. Claude API بخش هوش مصنوعی نوشتن محتواست، SMTP و IMAP ایمیل‌ها را می‌فرستند و دریافت می‌کنند، Google Drive اسناد را نگه می‌دارد و Docker اجرای امن سیستم را روی سرور ممکن می‌کند.",
      },
      {
        q: "در تحویل پروژه چه چیزهایی بود؟",
        a: "افزون بر خود سیستم، مستندات کامل پشتیبان‌گیری و امنیت هم آماده شد تا کسب‌وکار به ما وابسته نماند و بتواند سیستم را نگه دارد و گسترش دهد.",
        // TODO(owner): a measurable result for this system (e.g. hours saved per week, leads handled) and a client quote.
      },
      {
        q: "می‌خواهم فروشم را خودکار کنم؛ از کجا شروع کنیم؟",
        a: `از بررسی رایگان: فرایند فعلی فروشتان را بررسی می‌کنیم و می‌گوییم کدام بخش‌ها خودکارشدنی‌اند. یک دوره‌ی متمرکز اتوماسیون ظرف ${sprintFa} راه می‌افتد و قیمت قطعی و مکتوب می‌گیرید.`,
        details: askFa("/services/ai-automation", "اتوماسیون کسب‌وکار با هوش مصنوعی"),
      },
    ],
    en: [
      {
        q: "What is the real-estate sales system made of?",
        a: `Three main parts: ${en(re.n8nWorkflows)} n8n workflows that run operations (from central error handling to a daily digest), a ${en(re.crmTables)}-table Baserow CRM for projects, contacts, campaigns, interactions, tasks and documents, and Claude-assisted content with SMTP and IMAP email sending and receiving.`,
      },
      {
        q: "What path does a prospect take through the system?",
        a: "Workflows find and qualify an investor, write and send outreach, handle replies, analyze the project and prepare documents. Every interaction is logged in the CRM and a daily report reaches the team.",
        details: [
          {
            kind: "steps",
            items: ["Find and score an investor", "Write and send outreach with Claude and email", "Handle replies", "Analyze the project and create documents in Google Drive", "Log everything in the CRM and send a daily report"],
          },
        ],
      },
      {
        q: "What does each technology do?",
        a: "n8n is the workflow automation tool and Baserow the table database behind the CRM. The Claude API generates content, SMTP and IMAP send and receive email, Google Drive stores documents and Docker lets the system run safely on a server.",
      },
      {
        q: "What did the handover include?",
        a: "Besides the system itself, full backup and security documentation was prepared for handover, so the business does not depend on us and can maintain and extend the system.",
        // TODO(owner): a measurable result for this system (e.g. hours saved per week, leads handled) and a client quote.
      },
      {
        q: "I want to automate my sales; where do we start?",
        a: `With the free audit: we read your current sales process and tell you which parts can be automated. A focused automation sprint goes live in ${sprintEn} and you get a fixed quote in writing.`,
        details: askEn("/services/ai-automation", "Business AI automation"),
      },
    ],
  },

  // ============================================================================================ education
  codechee: {
    fa: [
      {
        q: "کدچی چطور ساخته شد؟",
        a: "کدچی پایتون، داده، هوش مصنوعی و امنیت سایبری را به دانش‌آموزان یاد می‌دهد و یادگیری‌اش باید حس بازی داشت. مسیرهای یادگیری بازی‌وار (استارکمپ) با دوره‌های مرحله‌بندی‌شده، بخش‌های بازی، آزمونک و اتاق فرار، برنامه‌هایی برای مدرسه‌ها و رویدادهایی مثل شریف کاپ، و حساب کاربری دانش‌آموز با پیگیری پیشرفت ساختیم.",
      },
      {
        q: "پلتفرم آموزشی بازی‌وار می‌خواهم؛ از کجا شروع کنم؟",
        a: "با بررسی رایگان: نیاز آموزشی و مخاطبتان را بررسی می‌کنیم و برای ساخت پلتفرم قیمت قطعی و مکتوب می‌دهیم.",
        details: askFa("/industries/education", "طراحی سایت و پلتفرم آموزشی"),
        // TODO(owner): a measurable result (students, courses) and a client quote.
      },
    ],
    en: [
      {
        q: "How was Codechee built?",
        a: "Codechee teaches Python, data, AI and cybersecurity to school students, and learning had to feel like play. We built gamified learning paths (Starcamps) with leveled courses, gameplay, quiz and escape-room sections, programs for schools and events such as Sharif Cup, and student accounts with progress tracking.",
      },
      {
        q: "I want a gamified learning platform; where do I start?",
        a: "With the free audit: we read your learning needs and audience and give you a fixed quote in writing for building the platform.",
        details: askEn("/industries/education", "Education websites and platforms"),
        // TODO(owner): a measurable result (students, courses) and a client quote.
      },
    ],
  },

  konjed: {
    fa: [
      {
        q: "کنجد چطور ساخته شد؟",
        a: "کنجد مهارت‌های زندگی مثل مدیریت پول، حل مسئله و کارآفرینی را یاد می‌دهد و محصول باید اول حس بازی بدهد و بعد حس کلاس. ورودی سینمایی در دنیایی بازی‌گونه و تصویرسازی‌شده، بخش بازی با مینی‌گیم‌های مهارتی، مأموریت، امتیاز و دستاورد، مدرسه‌ی مهارت و ویترین پروژه‌های هنرجوها را ساختیم.",
      },
      {
        q: "بخش بازی و مأموریت‌ها به چه کاری می‌آیند؟",
        a: "هر مینی‌گیم یک مهارت را تمرین می‌دهد (مثلاً مدیریت پول یا حل مسئله) و مأموریت‌ها و امتیازها به پیشرفت پاداش می‌دهند تا یادگیری با انگیزه ادامه پیدا کند.",
      },
      {
        q: "پلتفرم آموزشی بازی‌گونه برای نوجوان‌ها می‌خواهم؛ از کجا شروع کنم؟",
        a: "بررسی رایگان را رزرو کنید؛ مخاطب و مهارت‌های هدف را بررسی می‌کنیم و قیمت قطعی و مکتوب می‌دهیم.",
        details: askFa("/industries/education", "پلتفرم‌های آموزشی"),
        // TODO(owner): a measurable result and a client quote.
      },
    ],
    en: [
      {
        q: "How was Konjed built?",
        a: "Konjed teaches life skills such as money management, problem solving and entrepreneurship, and the product had to feel like a game first and a course second. We built a cinematic entry experience in an illustrated game world, an arcade of skill-based mini games, missions, points and achievements, a skill school and a showcase of learners' projects.",
      },
      {
        q: "What are the arcade and missions for?",
        a: "Each mini game practises one skill (for example money management or problem solving), and missions and points reward progress so learning keeps going with motivation.",
      },
      {
        q: "I want a play-based learning platform for teenagers; where do I start?",
        a: "Book the free audit; we read your audience and target skills and give you a fixed quote in writing.",
        details: askEn("/industries/education", "Education platforms"),
        // TODO(owner): a measurable result and a client quote.
      },
    ],
  },

  // ============================================================================================ stores and brands
  "exam-abad": {
    fa: [
      {
        q: "اگزم آباد برای چه کسی ساخته می‌شود؟",
        a: "برای داوطلبان IMAT، آزمون ورودی رشته‌ی پزشکی به زبان انگلیسی در ایتالیا، که می‌خواهند پیش از آزمون اصلی خودشان را در همان قالب بسنجند. رابط آزمون انگلیسی است، چون خود آزمون هم انگلیسی است.",
        details: [
          p("قالبی که پلتفرم پیاده می‌کند همان قالب رسمی است: ۶۰ سؤال در ۱۰۰ دقیقه، ۱٫۵ امتیاز برای پاسخ درست و ۰٫۴ نمره‌ی منفی برای پاسخ غلط. سؤال‌ها در پنج بخش‌اند: درک مطلب و اطلاعات عمومی، استدلال منطقی، زیست‌شناسی، شیمی و ریاضی و فیزیک."),
          p("پروژه هنوز تمام نشده است. تصویرهای این صفحه از نسخه‌ی در حال ساخت گرفته شده‌اند و نمره و رتبه‌ای که در کارنامه می‌بینید داده‌ی نمونه است، نه نتیجه‌ی یک داوطلب واقعی. تا وقتی آماده نشده، نشانی سایت را هم اینجا نمی‌گذاریم."),
        ],
      },
      {
        q: "اگر وسط آزمون اینترنت قطع شود چه اتفاقی می‌افتد؟",
        a: "پاسخ‌ها در یک صف روی دستگاه می‌مانند و با برگشتن اتصال به سرور فرستاده می‌شوند. داوطلب می‌تواند ادامه دهد و اگر صفحه را ببندد و دوباره باز کند، از همان جا پیش می‌رود.",
        details: [
          p("زمان‌سنج را سرور نگه می‌دارد، نه ساعت گوشی یا لپ‌تاپ. به این ترتیب همه همان مقدار وقت دارند و عوض کردن ساعت دستگاه اثری ندارد. ناوبر سؤال‌ها هم نشان می‌دهد کدام سؤال پاسخ داده شده و کدام برای مرور علامت خورده است."),
          p("برای داوطلب داخل ایران، طرح معماری سرور اصلی را داخل کشور می‌گذارد و یک نشانی بین‌المللی برای داوطلبان خارج دارد. فایل‌ها و فونت‌ها هم از خود سرور می‌آیند و پلتفرم به شبکه‌ی توزیع محتوای خارجی وابسته نیست."),
        ],
      },
      {
        q: "کارنامه و پنل مدیریت چه کاری می‌کنند؟",
        a: "کارنامه نمره‌ی کل، رتبه و میانگین کلاس را کنار تفکیک درس‌ها نشان می‌دهد و داوطلب می‌تواند هر سؤال را با پاسخ درست و توضیحش مرور کند. پنل مدیریت برای تیم طراح آزمون است.",
        details: [
          p("طراح سؤال فرمول، نماد شیمی و تصویر را در ویرایشگر وارد می‌کند و مدیر ارشد حساب داوطلبان و آزمون‌ها را مدیریت می‌کند. سه نقش جدا داریم: مدیر ارشد، طراح سؤال و داوطلب، تا هر کس فقط همان چیزی را ببیند که به کارش مربوط است."),
          links([{ label: "طراحی سایت آموزشی", href: "/industries/education" }, { label: "رزرو بررسی رایگان", href: "/contact" }]),
        ],
      },
    ],
    en: [
      {
        q: "Who is Exam Abad for?",
        a: "IMAT candidates, meaning people applying to English-taught medicine in Italy, who want to test themselves in the same format before the real sitting. The exam interface is in English because the exam is.",
        details: [
          p("The platform follows the official format: 60 questions in 100 minutes, 1.5 points for a correct answer and minus 0.4 for a wrong one. The questions fall into five sections: reading and general knowledge, logical reasoning, biology, chemistry, and mathematics with physics."),
          p("The project is not finished. The pictures on this page come from the version under construction, and the score and rank on the report card are sample data, not a real candidate's result. Until it is ready we do not publish its address here."),
        ],
      },
      {
        q: "What happens if the connection drops during an exam?",
        a: "Answers wait in a queue on the device and are sent to the server when the connection returns. The candidate keeps working, and closing and reopening the page continues from the same place.",
        details: [
          p("The server keeps the timer, not the clock of the phone or laptop, so everyone gets the same amount of time and changing the device clock does nothing. The question navigator shows which questions are answered and which are flagged for review."),
          p("For candidates inside Iran, the architecture places the main server in the country and offers an international address for those abroad. Files and fonts are served by the platform itself, without depending on a foreign content delivery network."),
        ],
      },
      {
        q: "What do the report card and the admin area do?",
        a: "The report card puts the total score, rank and class average next to a breakdown by subject, and the candidate can review each question with the correct answer and its explanation. The admin area is for the people who write and run the exams.",
        details: [
          p("A question designer enters formulas, chemistry notation and images in an editor, while a super admin manages candidate accounts and exams. There are three separate roles, super admin, question designer and candidate, so each person sees only what their work needs."),
          links([{ label: "Education website design", href: "/industries/education" }, { label: "Book the free audit", href: "/contact" }]),
        ],
      },
    ],
  },
  "imat-quiz-arena": {
    fa: [
      {
        q: "یک دست بازی در ربات چطور پیش می‌رود؟",
        a: "یک نفر در گروه دستور شروع مسابقه را می‌فرستد، بقیه دکمه‌ی آماده‌ام را می‌زنند و ربات سؤال‌ها را یکی‌یکی می‌فرستد. پاسخ درستِ سریع‌تر امتیاز بیشتری دارد و آخر بازی رتبه‌بندی در همان گروه منتشر می‌شود.",
        details: [
          p("سؤال‌ها از زیست‌شناسی، شیمی، فیزیک، ریاضی و منطق‌اند و هر کدام به شکل یک کارت تصویری می‌رسد تا فرمول و جدول روی هر گوشی درست دیده شود. بعد از بسته شدن سؤال، پاسخ درست، توضیح کوتاه و سریع‌ترین بازیکن نشان داده می‌شود."),
          p("بیرون از بازی گروهی هم می‌شود تک‌نفره تمرین کرد، چالش روزانه و حالت‌های بقا و سرعت را امتحان کرد، مأموریت‌های روز را دید و پیشرفت خود را درس‌به‌درس دنبال کرد."),
        ],
      },
      {
        q: "جلوی تقلب چطور گرفته می‌شود؟",
        a: "همه‌ی تصمیم‌ها سمت سرور است. زمان پاسخ را سرور اندازه می‌گیرد، پاسخ درست پیش از بسته شدن سؤال در هیچ پیامی نیست و دکمه‌ها امضا دارند تا کسی نتواند آن‌ها را جعل یا تکرار کند.",
        details: [
          p("پاسخ‌های خیلی سریع و مشکوک علامت می‌خورند تا مدیر بررسی‌شان کند. با این حال هیچ رباتی نمی‌تواند جلوی پرسیدن پاسخ از دوست یا جست‌وجو در اینترنت را کامل بگیرد؛ زمان کوتاه هر سؤال و امتیاز سرعت فقط این کار را سخت‌تر می‌کند."),
        ],
      },
      {
        q: "سؤال‌ها از کجا می‌آیند و الان ربات در چه مرحله‌ای است؟",
        a: "تیم می‌تواند سؤال‌ها را از فایل وارد کند و بازیکن‌ها هم می‌توانند سؤال پیشنهاد بدهند. هیچ سؤال پیشنهادی بدون تأیید مدیر وارد بازی نمی‌شود.",
        details: [
          p("پنل مدیریت آمار کلی، بانک سؤال، گزارش خطای سؤال‌ها، نقش کاربران، ارسال اطلاعیه و تاریخچه‌ی تغییرات را یک‌جا دارد. ربات هنوز در حال توسعه است و روی تلگرام واقعی راه‌اندازی نشده؛ تصویرهای این صفحه طرح محصول با داده‌ی نمایشی و بازیکنان خیالی‌اند."),
          links([{ label: "اتوماسیون و هوش مصنوعی", href: "/services/ai-automation" }, { label: "رزرو بررسی رایگان", href: "/contact" }]),
        ],
      },
    ],
    en: [
      {
        q: "How does one game run in the bot?",
        a: "Someone in the group sends the quiz command, the others tap Ready, and the bot posts the questions one at a time. A faster correct answer earns more points, and the ranking is posted in the same group at the end.",
        details: [
          p("Questions cover biology, chemistry, physics, maths and logic, and each one arrives as an image card so formulas and tables look right on any phone. Once a question closes, the correct answer, a short explanation and the fastest player are shown."),
          p("Outside group games a player can practise alone, try the daily challenge, survival and speed rounds, check the day's missions and follow their accuracy subject by subject."),
        ],
      },
      {
        q: "How is cheating handled?",
        a: "Every decision is made on the server. The server measures answer time, the correct answer appears in no message before the question closes, and buttons are signed so they cannot be forged or replayed.",
        details: [
          p("Suspiciously fast answers are flagged for an admin to look at. No bot can fully stop someone from asking a friend or searching online, though; a short time limit and speed scoring only make it harder."),
        ],
      },
      {
        q: "Where do the questions come from, and what stage is the bot at?",
        a: "The team can import questions from a file and players can suggest their own. No suggested question enters a game until a moderator approves it.",
        details: [
          p("The admin dashboard holds the overview, question bank, question reports, user roles, announcements and an audit log in one place. The bot is still in development and has not yet been run against real Telegram; the pictures on this page are product mockups with demo data and fictional players."),
          links([{ label: "AI and automation", href: "/services/ai-automation" }, { label: "Book the free audit", href: "/contact" }]),
        ],
      },
    ],
  },
  "nira-perfume": {
    fa: [
      {
        q: "فروشگاه عطر نیرا چطور ساخته شد؟",
        a: "نیرا عطر اصل می‌فروشد و برای برندها عطر اختصاصی می‌سازد و سایت باید هر دو را با حس آرام و لوکس یک عطرسرا و به زبان فارسی نشان دهد. ویترینی برندمحور با مجموعه‌ی نیرا، بخش ساخت عطر سازمانی، صفحه‌های گالری و آرشیو و جست‌وجوی محصول و سبد خرید ساختیم.",
      },
      {
        q: "فروشگاه برای یک برند لوکس می‌خواهم؛ چه کنم؟",
        a: "بررسی رایگان را رزرو کنید؛ محصولات و برندتان را بررسی می‌کنیم و قیمت قطعی و مکتوب می‌دهیم.",
        details: askFa("/services/website-design/ecommerce", "طراحی سایت فروشگاهی"),
        // TODO(owner): a measurable result and a client quote.
      },
    ],
    en: [
      {
        q: "How was the Nira Perfume store built?",
        a: "Nira sells original fragrances and creates custom perfumes for brands, and the site had to present both with the calm, premium feel of a luxury house, in Persian. We built a brand-led storefront with the Nira collection, a dedicated section for custom corporate perfumes, gallery and archive pages, product search and a cart.",
      },
      {
        q: "I want a store for a luxury brand; what do I do?",
        a: "Book the free audit; we read your products and brand and give you a fixed quote in writing.",
        details: askEn("/services/website-design/ecommerce", "E-commerce website design"),
        // TODO(owner): a measurable result and a client quote.
      },
    ],
  },

  "mojasame-saidi": {
    fa: [
      {
        q: "فروشگاه مجسمه سعیدی چطور ساخته شد؟",
        a: "اثر دست‌ساز باید دیده شود. هدف فروشگاهی بود که روی گوشی لوکس به نظر برسد، در گوگل پیدا شود و بعدها پنل مدیریت هم بپذیرد. فروشگاهی موبایل‌محور و سئومحور با دسته‌بندی روشن محصولات، سبد خرید پایدار با مرز روشن میان کاربر مهمان و واردشده، فرم‌های خرید با بررسی خودکار ورودی‌ها و لایه‌ی داده‌ی آماده‌ی بهره‌برداری ساختیم.",
      },
      {
        q: "هر فناوری چه نقشی دارد؟",
        a: "نکست جی اس 15 صفحه‌ها را سمت سرور می‌سازد، Prisma ORM و PostgreSQL داده‌ها را مدیریت می‌کنند، Zustand وضعیت سبد خرید را نگه می‌دارد و Zod ورودی فرم‌ها را بررسی می‌کند.",
      },
      {
        q: "فروشگاه برای محصول دست‌ساز می‌خواهم؛ چه کنم؟",
        a: "بررسی رایگان را رزرو کنید؛ محصولاتتان را بررسی می‌کنیم و قیمت قطعی و مکتوب می‌دهیم.",
        details: askFa("/services/website-design/ecommerce", "طراحی سایت فروشگاهی"),
        // TODO(owner): a measurable result and a client quote.
      },
    ],
    en: [
      {
        q: "How was the Mojasame Saidi store built?",
        a: "Handcrafted pieces need room to be seen. The store had to feel premium on a phone, be found in search and be ready for admin workflows later. We built a mobile-first, SEO-focused storefront with clear product categories, a persistent cart with clear authentication boundaries, validated forms through checkout and a production-ready data layer.",
      },
      {
        q: "What do the technologies do?",
        a: "Next.js 15 builds pages on the server, Prisma ORM and PostgreSQL manage the store's data, Zustand holds the cart state and Zod validates form input so incomplete orders are caught before checkout.",
      },
      {
        q: "I want a store for handmade products; what do I do?",
        a: "Book the free audit; we read your products and give you a fixed quote in writing.",
        details: askEn("/services/website-design/ecommerce", "E-commerce website design"),
        // TODO(owner): a measurable result and a client quote.
      },
    ],
  },

};

// Names the project, so the closing sentence is not the same word for word on a dozen case studies.
const CTA: Record<Locale, (title: string) => string> = {
  fa: (title) => ` تماس ۳۰ دقیقه‌ای است؛ برای پروژه‌ای مثل «${title}» مسئله را بیاورید، لازم نیست برنامه داشته باشید، و فقط برای دامنه‌ی توافق‌شده و مکتوب پرداخت می‌کنید.`,
  en: (title) => ` The call takes 30 minutes: for a project like ${title}, bring the problem, not a plan, and you pay only for the scope agreed in writing.`,
};
const words = (t: string) => t.trim().split(/\s+/).length;

/** A call-to-action answer (one that links to /contact) shorter than a direct answer should be gets the standard call details. */
export const more: More = Object.fromEntries(
  Object.entries(raw).map(([slug, byLocale]) => [
    slug,
    Object.fromEntries(
      (Object.keys(byLocale) as Locale[]).map((locale) => [
        locale,
        // Longer case-study sections (projects-extra.ts) go in before the closing "where do we start" question.
        [...byLocale[locale].slice(0, -1), ...(extra[slug]?.[locale] ?? []), ...(care[slug]?.[locale] ?? []), ...byLocale[locale].slice(-1)].map((x) =>
          x.a && words(x.a) < 25 && x.details?.some((d) => d.kind === "links" && d.items.some((i) => i.href === "/contact")) ? { ...x, a: x.a + CTA[locale](projects.find((p) => p.slug === slug)?.[locale].title ?? "") } : x,
        ),
      ]),
    ),
  ]),
) as More;
