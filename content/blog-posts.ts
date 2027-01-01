import type { Block, Post, Section } from "./blog";

/** Content plan rows 13–17. No figures or results are quoted that the site or a public standard does not state. */

const p = (text: string): Block => ({ kind: "p", text });
const list = (...items: string[]): Block => ({ kind: "list", items });
const steps = (...items: string[]): Block => ({ kind: "steps", items });
const table = (caption: string, head: string[], rows: string[][]): Block => ({ kind: "table", caption, head, rows });
const note = (title: string, text: string): Block => ({ kind: "callout", title, text });
const s = (id: string, h2: string, ...blocks: Block[]): Section => ({ id, h2, blocks });
const q = (question: string, a: string) => ({ q: question, a });

const date = "2026-12-13";
const base = { status: "published" as const, published: date, updated: date };

export const planPosts: Post[] = [
  {
    ...base,
    slug: "what-is-crm",
    author: "Iman Niknam|ایمان نیک‌نام",
    category: "ai",
    minutes: 6,
    keyword: "crm چیست",
    links: [
      { href: "/services/business-development", en: "Business development service", fa: "خدمت توسعه‌ی کسب‌وکار" },
      { href: "/services/ai-automation", en: "AI automation service", fa: "خدمت اتوماسیون هوش مصنوعی" },
    ],
    fa: {
      metaTitle: "CRM چیست و کدام کسب‌وکارها لازمش دارند؟",
      metaDescription:
        "CRM چیست، چه زمانی کسب‌وکار کوچک به آن نیاز دارد و چطور یک CRM سبک را با Baserow یا HubSpot راه بیندازید و به اتوماسیون وصل کنید.",
      h1: "**CRM** چیست و کدام کسب‌وکارها به آن نیاز دارند؟",
      answer:
        "CRM چیست؟ سیستمی برای مدیریت ارتباط با مشتری که نشان می‌دهد هر مشتری از کجا آمده، تا کجا پیش رفته و قدم بعدی با چه کسی است. اگر پیگیری‌ها به حافظه‌ی آدم‌ها یا چند فایل پراکنده وابسته است، وقت آن رسیده است.",
      intro:
        "نرم‌افزار CRM (یا سی‌آرام) برای خیلی‌ها یعنی سامانه‌ای بزرگ و پرهزینه که فقط به درد شرکت‌ها می‌خورد. در عمل، کسب‌وکار کوچک معمولاً به چیزی بسیار ساده‌تر نیاز دارد: یک جای مشترک برای مشتری‌ها و چند کار خودکار دور آن. این مطلب درباره‌ی همین نسخه‌ی سبک است.",
      sections: [
        s("signs", "از کجا بفهمیم به CRM نیاز داریم؟",
          p("تعداد مشتری معیار دقیقی نیست؛ مهم این است که اطلاعات چقدر پخش شده و چند نفر با آن کار می‌کنند. این نشانه‌ها را ببینید:"),
          list(
            "کسی نمی‌داند با یک مشتری آخرین بار چه کسی و درباره‌ی چه چیزی حرف زده است.",
            "لیدها از سایت، تلگرام، اینستاگرام و تماس تلفنی می‌رسند و هر کدام جای جداگانه‌ای ثبت می‌شوند.",
            "وقتی یکی از همکارها مرخصی است، پیگیری مشتری‌های او متوقف می‌شود.",
            "برای دانستن اینکه این ماه چند فرصت فروش باز است باید از چند نفر بپرسید.",
          ),
          p("اگر دو مورد از این‌ها آشناست، مشکل از کم‌کاری تیم نیست؛ ابزار مشترک ندارید."),
        ),
        s("light", "CRM سبک برای کسب‌وکار کوچک",
          p("لازم نیست از روز اول ده‌ها قابلیت داشته باشید. چهار جدول اغلب کافی است: مخاطبان، فرصت‌های فروش، تعامل‌ها و کارها. دو مسیر رایج برای شروع این‌هاست:"),
          table("مقایسه‌ی دو راه شروع",
            ["گزینه", "مناسب برای", "نکته"],
            [
              ["Baserow", "کسی که می‌خواهد ساختار را دقیقاً مطابق کار خودش بچیند", "پایگاه داده‌ی متن‌باز با ظاهر جدولی؛ روی سرور خودتان هم نصب می‌شود"],
              ["HubSpot", "تیمی که یک CRM آماده با مراحل فروش می‌خواهد", "نسخه‌ی رایگان دارد؛ شرایط دسترسی از ایران را پیش از انتخاب بررسی کنید"],
            ]),
          p(`ما در سیستم فروش املاک، CRM را با Baserow ساختیم، چون می‌خواستیم ساختار دقیقاً مطابق فرایند همان کسب‌وکار باشد.`),
        ),
        s("automation", "CRM وقتی ارزش پیدا می‌کند که به اتوماسیون وصل شود",
          p("CRMی که کسی پرش نمی‌کند، فقط یک جدول خالی است. راه حل این است که ثبت اطلاعات تا حد ممکن خودکار باشد:"),
          steps(
            "فرم سایت یا پیام پیام‌رسان می‌رسد و خودکار یک مخاطب و یک فرصت ساخته می‌شود.",
            "مسئول پیگیری تعیین می‌شود و اعلانش را دریافت می‌کند.",
            "اگر تا مهلت مشخص تعاملی ثبت نشود، یادآوری فرستاده می‌شود.",
            "هر صبح خلاصه‌ی فرصت‌های باز و کارهای عقب‌افتاده برای مدیر آماده است.",
          ),
          p("ابزارهایی مثل n8n این اتصال‌ها را بدون برنامه‌نویسی سنگین برقرار می‌کنند. هوش مصنوعی هم می‌تواند متن پیام را خلاصه و دسته‌بندی کند، ولی تصمیم مهم را باید آدم بگیرد."),
        ),
        s("mistakes", "اشتباه‌های رایج در راه‌اندازی",
          list(
            "انتخاب نرم‌افزار پیش از نوشتن مراحل فروش خودتان.",
            "ساختن فیلدهای زیاد که هیچ‌کس پرشان نمی‌کند.",
            "وارد کردن داده‌ی قدیمی بدون حذف تکراری‌ها.",
            "نداشتن مسئول مشخص برای مرتب نگه داشتن داده‌ها.",
          ),
          note("پیشنهاد ما", "پیش از خرید هر ابزاری، مسیر مشتری را روی یک صفحه کاغذ بکشید. همان صفحه طرح اولیه‌ی CRM شماست."),
        ),
      ],
      faq: [
        q("فرق CRM با یک فایل اکسل چیست؟", "اکسل فهرست نگه می‌دارد، ولی CRM تاریخچه‌ی تعامل، مسئول و قدم بعدی را کنار هر مشتری دارد و می‌تواند یادآوری و گزارش خودکار بسازد."),
        q("راه‌اندازی CRM سبک از کجا شروع می‌شود؟", "از نوشتن مراحل فروش و مشخص کردن اینکه در هر مرحله چه اطلاعاتی لازم است. انتخاب ابزار قدم بعدی است."),
        q("آیا تیم دو سه نفره هم CRM لازم دارد؟", "اگر لیدها از چند کانال می‌رسند و پیگیری فراموش می‌شود، بله؛ با یک نسخه‌ی ساده و چند کار خودکار."),
      ],
      closing: "اگر نمی‌دانید از کدام ابزار شروع کنید، مسیر فروش فعلی‌تان را برایمان بگویید.",
    },
    en: {
      metaTitle: "What is a CRM and who actually needs one?",
      metaDescription:
        "What a CRM is, the signs a small business needs one, and how to set up a light CRM with Baserow or HubSpot and connect it to automation.",
      h1: "What is a **CRM**, and which businesses need one?",
      answer:
        "A CRM (customer relationship management system) shows where each customer came from, how far they have got and who owns the next step. If follow-up depends on memory or scattered files, it is time for one.",
      intro:
        "Many owners picture a CRM as a large, expensive system for big companies. In practice a small business usually needs something much simpler: one shared place for customers and a few automatic actions around it. This article is about that light version.",
      sections: [
        s("signs", "How do you know you need a CRM?",
          p("The number of customers is not the best measure; what matters is how scattered the information is and how many people work with it. Look for these signs:"),
          list(
            "Nobody knows who last spoke to a customer, or about what.",
            "Leads arrive from the website, Telegram, Instagram and phone calls, and each is noted somewhere different.",
            "When a colleague is away, their follow-ups stop.",
            "To learn how many opportunities are open this month, you have to ask several people.",
          ),
          p("If two of these sound familiar, the team is not careless; it lacks a shared tool."),
        ),
        s("light", "A light CRM for a small business",
          p("You do not need dozens of features on day one. Four tables are often enough: contacts, opportunities, interactions and tasks. Two common ways to start:"),
          table("Two ways to start",
            ["Option", "Good for", "Note"],
            [
              ["Baserow", "Shaping the structure exactly around your own process", "Open-source database with a spreadsheet feel; can be self-hosted"],
              ["HubSpot", "A team that wants a ready CRM with sales stages", "Has a free tier; check availability in your country first"],
            ]),
          p("In the real-estate sales system we built, the CRM runs on Baserow because the structure had to match that business's own process."),
        ),
        s("automation", "A CRM earns its place when automation feeds it",
          p("A CRM nobody fills in is an empty table. The fix is to record as much as possible automatically:"),
          steps(
            "A website form or messenger message arrives and a contact and opportunity are created.",
            "An owner is assigned and notified.",
            "If no interaction is logged by the deadline, a reminder goes out.",
            "Every morning the manager gets the open opportunities and overdue tasks.",
          ),
          p("Tools such as n8n make these connections without heavy development. AI can summarise and sort messages, but important decisions stay with people."),
        ),
        s("mistakes", "Common setup mistakes",
          list(
            "Choosing software before writing down your own sales stages.",
            "Creating many fields that nobody fills in.",
            "Importing old data without removing duplicates.",
            "Leaving no one in charge of keeping the data clean.",
          ),
          note("Our advice", "Before buying any tool, draw the customer's path on one sheet of paper. That sheet is the first draft of your CRM."),
        ),
      ],
      faq: [
        q("How is a CRM different from a spreadsheet?", "A spreadsheet keeps a list; a CRM keeps the history, owner and next step beside each customer and can send reminders and reports."),
        q("Where does a light CRM setup begin?", "With writing down your sales stages and what information each stage needs. The tool comes after."),
        q("Does a team of two or three need a CRM?", "If leads come from several channels and follow-ups slip, yes, in a simple form with a few automations."),
      ],
      closing: "If you are not sure which tool to start with, tell us how you sell today.",
    },
  },
  {
    ...base,
    slug: "custom-online-store",
    author: "Sina Razi|سینا راضی",
    category: "web",
    minutes: 6,
    keyword: "طراحی سایت فروشگاهی اختصاصی",
    links: [
      { href: "/services/website-design/ecommerce", en: "E-commerce website design", fa: "طراحی سایت فروشگاهی" },
      { href: "/work/mojasame-saidi", en: "Case study: Mojasame Saidi store", fa: "نمونه‌کار: فروشگاه مجسمه سعیدی" },
    ],
    fa: {
      metaTitle: "طراحی سایت فروشگاهی اختصاصی؛ امکانات ضروری",
      metaDescription:
        "طراحی سایت فروشگاهی اختصاصی و بدون قالب: امکانات ضروری، اشتباه‌های رایج، عواملی که هزینه‌ی فروشگاه اینترنتی را تعیین می‌کنند و زمان مناسبش.",
      h1: "طراحی سایت فروشگاهی **اختصاصی**: امکانات ضروری و اشتباه‌های رایج",
      answer:
        "طراحی سایت فروشگاهی اختصاصی یعنی ساختن فروشگاه اینترنتی بدون قالب آماده، مطابق محصولات و شیوه‌ی فروش خودتان. وقتی می‌ارزد که قالب‌ها جلوی مسیر خرید، سرعت یا مدیریت سفارش را بگیرند.",
      intro:
        "فروشگاه‌ساز و قالب آماده برای شروع سریع خوب‌اند. ولی بعضی کسب‌وکارها خیلی زود به محدودیت می‌خورند: محصول چند ویژگی دارد که قالب نمی‌شناسد، یا سفارش باید به انبار و حسابداری وصل شود. آن‌وقت ساخت اختصاصی معنا پیدا می‌کند.",
      sections: [
        s("features", "امکانات ضروری یک فروشگاه اینترنتی",
          p("پیش از هر امکان تزئینی، این‌ها باید درست کار کنند:"),
          list(
            "جست‌وجو و فیلتر بر اساس ویژگی‌هایی که مشتری واقعاً می‌پرسد.",
            "صفحه‌ی محصول با تصویرهای واضح، موجودی، قیمت و شرایط ارسال.",
            "سبد خرید و تسویه‌ی کوتاه، بدون اجبار به فرم‌های بلند.",
            "درگاه پرداخت و پیگیری وضعیت سفارش.",
            "پنل مدیریت ساده برای محصول، موجودی و سفارش‌ها.",
            "ساختار سالم برای سئو: آدرس‌های خوانا، عنوان و توضیح برای هر صفحه و نقشه‌ی سایت.",
          ),
        ),
        s("mistakes", "اشتباه‌های رایج",
          steps(
            "طراحی برای دسکتاپ و رها کردن موبایل، در حالی که بیشتر خریدارها با گوشی می‌آیند.",
            "تصویرهای سنگین که صفحه را کند می‌کنند.",
            "پنهان کردن هزینه‌ی ارسال تا مرحله‌ی آخر.",
            "وارد کردن محصولات بدون دسته‌بندی روشن و توضیح اختصاصی.",
            "تغییر آدرس صفحه‌ها هنگام بازطراحی بدون ریدایرکت.",
          ),
        ),
        s("cost", "هزینه‌ی فروشگاه اینترنتی به چه چیزهایی بستگی دارد؟",
          p("عدد ثابتی وجود ندارد و هر عددی پیش از شناخت کار، حدس است. این عوامل هزینه را می‌سازند:"),
          table("عوامل مؤثر بر هزینه",
            ["عامل", "چرا مهم است"],
            [
              ["تعداد و پیچیدگی محصولات", "ویژگی‌ها و تنوع‌ها ساختار داده و فیلترها را تعیین می‌کنند"],
              ["اتصال‌ها", "انبار، حسابداری، پیامک و پیک هر کدام کار جداگانه دارند"],
              ["طراحی", "طراحی از صفر وقت بیشتری از قالب آماده می‌خواهد"],
              ["انتقال داده", "مهاجرت از سایت قبلی باید همراه ریدایرکت باشد"],
            ]),
          p("ما پیش از پرداخت، قیمت قطعی و مکتوب می‌دهیم تا وسط کار غافلگیر نشوید."),
        ),
        s("when", "کی قالب آماده کافی است؟",
          p("اگر تازه شروع کرده‌اید، محصولات ساده‌ای دارید و می‌خواهید بازار را بسنجید، قالب یا فروشگاه‌ساز انتخاب معقولی است. ساخت اختصاصی را برای زمانی نگه دارید که محدودیت‌ها واقعاً فروش یا وقت تیم را می‌گیرند."),
          note("قبل از تصمیم", "سه کاری را که امروز در فروشگاه فعلی‌تان سخت انجام می‌شود بنویسید. اگر قالب از پس آن‌ها برنمی‌آید، دلیل کافی برای ساخت اختصاصی دارید."),
        ),
      ],
      faq: [
        q("فروشگاه اینترنتی بدون قالب چه برتری‌ای دارد؟", "ساختار، ظاهر و مسیر خرید مطابق محصول شما ساخته می‌شود و کد اضافه‌ی قالب سرعت سایت را نمی‌گیرد."),
        q("ساخت فروشگاه اختصاصی چقدر طول می‌کشد؟", "به تعداد امکانات و اتصال‌ها بستگی دارد. زمان‌بندی را بعد از بررسی نیازها و پیش از شروع، مکتوب اعلام می‌کنیم."),
        q("می‌توانم بعداً امکان تازه اضافه کنم؟", "بله؛ یکی از دلایل ساخت اختصاصی همین است که امکان تازه را بدون درگیر شدن با محدودیت قالب اضافه کنید."),
      ],
      closing: "اگر فروشگاهتان از قالب فعلی بزرگ‌تر شده است، نیازتان را برایمان بنویسید.",
    },
    en: {
      metaTitle: "Custom online store: must-haves and mistakes",
      metaDescription:
        "When a custom online store is worth building, the features it needs, common mistakes and what really drives the cost of an e-commerce website.",
      h1: "Building a **custom** online store: essential features and common mistakes",
      answer:
        "A custom online store is built without a ready-made theme, around your products and the way you sell. It is worth it when a theme gets in the way of checkout, speed or order handling.",
      intro:
        "Store builders and themes are a good quick start. Some businesses hit their limits early, though: a product has options the theme does not understand, or orders must connect to stock and accounting. That is when a custom build makes sense.",
      sections: [
        s("features", "Features a store cannot do without",
          p("Before anything decorative, these have to work well:"),
          list(
            "Search and filters based on the attributes customers really ask about.",
            "Product pages with clear pictures, availability, price and delivery terms.",
            "A short cart and checkout without long forced forms.",
            "A payment gateway and order tracking.",
            "A simple admin panel for products, stock and orders.",
            "Sound SEO structure: readable addresses, a title and description per page, and a sitemap.",
          ),
        ),
        s("mistakes", "Common mistakes",
          steps(
            "Designing for desktop and neglecting the phone, where most shoppers arrive.",
            "Heavy images that slow pages down.",
            "Hiding delivery cost until the last step.",
            "Loading products without clear categories or original descriptions.",
            "Changing page addresses in a redesign without redirects.",
          ),
        ),
        s("cost", "What drives the cost of an online store?",
          p("There is no single number, and any figure given before understanding the work is a guess. These factors shape it:"),
          table("Cost factors",
            ["Factor", "Why it matters"],
            [
              ["Number and complexity of products", "Options and variants decide the data structure and filters"],
              ["Integrations", "Stock, accounting, SMS and couriers are each separate work"],
              ["Design", "Designing from scratch takes longer than using a theme"],
              ["Data migration", "Moving from an old site must include redirects"],
            ]),
          p("We give a fixed quote in writing before any payment, so nothing surprises you halfway."),
        ),
        s("when", "When is a ready theme enough?",
          p("If you are just starting, sell simple products and want to test the market, a theme or store builder is sensible. Keep the custom build for when limits genuinely cost you sales or staff time."),
          note("Before deciding", "Write down three things that are awkward in your current store. If a theme cannot solve them, you have a good reason to build."),
        ),
      ],
      faq: [
        q("What is the advantage of a store without a theme?", "Structure, look and checkout are built around your product, and unused theme code does not slow the site."),
        q("How long does a custom store take to build?", "It depends on features and integrations. We state the schedule in writing after reviewing your needs and before starting."),
        q("Can features be added later?", "Yes. Adding new features without fighting a theme's limits is one of the reasons to build custom."),
      ],
      closing: "If your shop has outgrown its theme, tell us what you need.",
    },
  },
  {
    ...base,
    slug: "seo-launch-checklist",
    author: "Amirhossein Bazdar|امیرحسین بازدار",
    category: "growth",
    minutes: 6,
    keyword: "چک لیست سئو",
    links: [{ href: "/services/marketing-growth", en: "Marketing and growth service", fa: "خدمت بازاریابی و رشد" }],
    fa: {
      metaTitle: "چک لیست سئو پیش از لانچ سایت (۲۵ مورد)",
      metaDescription:
        "چک لیست سئو برای سایت جدید: ۲۵ کنترل فنی، محتوایی و اندازه‌گیری که پیش از انتشار سایت انجام دهید تا گوگل آن را درست ببیند.",
      h1: "**چک لیست سئو** پیش از لانچ سایت جدید (۲۵ مورد)",
      answer:
        "پیش از انتشار مطمئن شوید گوگل می‌تواند سایت را بخزد و ایندکس کند، هر صفحه عنوان و توضیح خودش را دارد، سایت روی موبایل سریع است و ابزارهای اندازه‌گیری وصل‌اند. این ۲۵ مورد همین‌ها را پوشش می‌دهد.",
      intro:
        "سئو قبل از انتشار ارزان‌تر است تا بعد از آن. اصلاح آدرس‌ها یا ساختار صفحه‌ها پس از ایندکس شدن، ریدایرکت و افت موقت به دنبال دارد. ما می‌گوییم سئو از اولین خط کد شروع می‌شود؛ این فهرست شکل عملی همان جمله است.",
      sections: [
        s("crawl", "خزش و ایندکس (۷ مورد)",
          steps(
            "دستور noindex نسخه‌ی آزمایشی از سایت اصلی برداشته شده است.",
            "فایل robots.txt صفحه‌های مهم و فایل‌های ظاهر سایت را نمی‌بندد.",
            "نقشه‌ی سایت XML ساخته شده و فقط آدرس‌های درست را دارد.",
            "هر صفحه یک آدرس canonical مشخص دارد.",
            "سایت فقط با HTTPS و یک دامنه‌ی اصلی (با www یا بدون آن) باز می‌شود.",
            "صفحه‌ی ۴۰۴ کد وضعیت درست برمی‌گرداند.",
            "آدرس‌های قدیمی، اگر سایت قبلی دارید، ریدایرکت ۳۰۱ دارند.",
          ),
        ),
        s("content", "محتوا و ساختار (۸ مورد)",
          steps(
            "هر صفحه‌ی مهم یک موضوع و یک عبارت جست‌وجوی اصلی دارد.",
            "عنوان هر صفحه یکتا و گویاست.",
            "توضیح متا برای هر صفحه جداگانه نوشته شده است.",
            "هر صفحه یک تیتر H1 و زیرتیترهای مرتب دارد.",
            "آدرس‌ها کوتاه و خوانا هستند.",
            "تصویرهای معنادار متن جایگزین دارند.",
            "صفحه‌ها با لینک داخلی به هم وصل‌اند و هیچ صفحه‌ای تنها نمانده است.",
            "متن آزمایشی و محتوای تکراری پاک شده است.",
          ),
        ),
        s("speed", "سرعت و موبایل (۵ مورد)",
          steps(
            "صفحه‌ها روی گوشی بدون اسکرول افقی نمایش داده می‌شوند.",
            "تصویرها فشرده و در اندازه‌ی مناسب هستند.",
            "فونت‌ها و اسکریپت‌های غیرضروری حذف یا دیرتر بارگذاری می‌شوند.",
            "شاخص‌های Core Web Vitals با PageSpeed Insights بررسی شده‌اند.",
            "دکمه‌ها و لینک‌ها با انگشت راحت لمس می‌شوند.",
          ),
        ),
        s("measure", "داده‌ی ساختاریافته و اندازه‌گیری (۵ مورد)",
          steps(
            "نشانه‌گذاری مناسب (سازمان، مقاله، محصول یا پرسش‌ها) اضافه و آزمایش شده است.",
            "Search Console وصل و نقشه‌ی سایت ثبت شده است.",
            "ابزار آمار بازدید نصب شده است.",
            "هدف‌های اصلی مثل ارسال فرم و تماس ثبت می‌شوند.",
            "عنوان و تصویر اشتراک‌گذاری در شبکه‌های اجتماعی درست است.",
          ),
          note("روز بعد از لانچ", "در Search Console آدرس صفحه‌ی اصلی را بررسی کنید و چند روز بعد گزارش ایندکس را ببینید. خطاهای اول معمولاً همان‌جا پیدا می‌شوند."),
        ),
      ],
      faq: [
        q("سئو سایت جدید چه زمانی نتیجه می‌دهد؟", "زمان ثابتی ندارد و به رقابت، محتوا و سابقه‌ی دامنه بستگی دارد. معمولاً باید به چند ماه فکر کرد، نه چند روز."),
        q("سئو فنی سایت کافی است؟", "نه. سئوی فنی راه دیده شدن را باز می‌کند؛ رتبه بیشتر به محتوای مفید و اعتبار سایت وابسته است."),
        q("اگر سایت منتشر شده باشد، این فهرست فایده دارد؟", "بله؛ همان موارد را بررسی کنید، ولی پیش از تغییر آدرس‌ها ریدایرکت‌ها را آماده کنید."),
      ],
      closing: "اگر می‌خواهید کسی پیش از انتشار سایت این‌ها را برایتان کنترل کند، پیام دهید.",
    },
    en: {
      metaTitle: "SEO checklist before launch: 25 checks",
      metaDescription:
        "A pre-launch SEO checklist for a new website: 25 technical, content and measurement checks so search engines can read your site from day one.",
      h1: "The **SEO checklist** to run before launching a site (25 checks)",
      answer:
        "Before launch, make sure search engines can crawl and index the site, every page has its own title and description, the site is quick on phones and measurement is connected. These 25 checks cover that.",
      intro:
        "SEO is cheaper before launch than after it. Changing addresses or page structure once they are indexed means redirects and a temporary dip. We say SEO starts with the first line of code; this list is that sentence in practice.",
      sections: [
        s("crawl", "Crawling and indexing (7 checks)",
          steps(
            "The test site's noindex has been removed from the live site.",
            "robots.txt does not block important pages or styling files.",
            "An XML sitemap exists and lists only correct addresses.",
            "Every page declares a canonical address.",
            "The site opens only on HTTPS and one main domain (with or without www).",
            "The 404 page returns the right status code.",
            "Old addresses, if there was a previous site, have 301 redirects.",
          ),
        ),
        s("content", "Content and structure (8 checks)",
          steps(
            "Each important page has one topic and one main search phrase.",
            "Every page title is unique and clear.",
            "Each page has its own meta description.",
            "Each page has one H1 and orderly subheadings.",
            "Addresses are short and readable.",
            "Meaningful images have alt text.",
            "Pages link to each other and none is orphaned.",
            "Placeholder and duplicate text is gone.",
          ),
        ),
        s("speed", "Speed and mobile (5 checks)",
          steps(
            "Pages fit a phone screen without sideways scrolling.",
            "Images are compressed and correctly sized.",
            "Unneeded fonts and scripts are removed or deferred.",
            "Core Web Vitals have been checked in PageSpeed Insights.",
            "Buttons and links are easy to tap.",
          ),
        ),
        s("measure", "Structured data and measurement (5 checks)",
          steps(
            "Suitable markup (organisation, article, product or questions) is added and tested.",
            "Search Console is connected and the sitemap submitted.",
            "An analytics tool is installed.",
            "Key goals such as form sends and calls are tracked.",
            "Social sharing titles and images are correct.",
          ),
          note("The day after launch", "Inspect the home page in Search Console and look at the indexing report a few days later. The first errors usually show up there."),
        ),
      ],
      faq: [
        q("When does SEO on a new site pay off?", "There is no fixed time; it depends on competition, content and the domain's history. Think in months rather than days."),
        q("Is technical SEO enough?", "No. It lets the site be seen; ranking depends more on useful content and reputation."),
        q("Is the list useful for a site already live?", "Yes. Run the same checks, but prepare redirects before changing any address."),
      ],
      closing: "If you want someone to check these before your site goes live, send us a message.",
    },
  },
  {
    ...base,
    slug: "telegram-instagram-sales-bot",
    author: "Iman Niknam|ایمان نیک‌نام",
    category: "ai",
    minutes: 5,
    keyword: "ربات پاسخگوی اینستاگرام",
    links: [
      { href: "/services/ai-automation", en: "AI automation service", fa: "خدمت اتوماسیون هوش مصنوعی" },
      { href: "/work/imat-quiz-arena", en: "A Telegram bot we are building", fa: "یک ربات تلگرامی در دست ساخت" },
    ],
    fa: {
      metaTitle: "ربات پاسخگوی اینستاگرام و تلگرام برای فروش",
      metaDescription:
        "ربات پاسخگوی اینستاگرام و ربات تلگرام فروش چه کارهایی را انجام می‌دهند، چه محدودیت‌هایی دارند و سناریوی غربال لید در دایرکت چطور است.",
      h1: "**ربات پاسخگوی اینستاگرام** و تلگرام برای فروش",
      answer:
        "ربات پاسخگوی اینستاگرام یا تلگرام به پرسش‌های تکراری فوراً جواب می‌دهد، اطلاعات اولیه‌ی خریدار را می‌گیرد و گفت‌وگوی آماده‌ی خرید را به آدم می‌سپارد. جای فروشنده را نمی‌گیرد؛ وقت او را آزاد می‌کند.",
      intro:
        "خیلی از کسب‌وکارهای فارسی‌زبان در پیام‌رسان می‌فروشند. قیمت، موجودی و روش ارسال را ده‌ها بار در روز می‌پرسند و خریدار جدی ممکن است بین همین پیام‌ها گم شود. پاسخ خودکار دایرکت برای همین مشکل است.",
      sections: [
        s("jobs", "ربات چه کارهایی را خوب انجام می‌دهد؟",
          list(
            "پاسخ فوری به پرسش‌های پرتکرار، حتی خارج از ساعت کاری.",
            "گرفتن اطلاعات لازم: محصول موردنظر، شهر، زمان خرید و راه تماس.",
            "ثبت خودکار گفت‌وگو در CRM.",
            "تحویل گفت‌وگو به آدم وقتی سؤال پیچیده است یا مشتری ناراضی است.",
          ),
        ),
        s("limits", "محدودیت‌هایی که باید بدانید",
          table("تفاوت دو کانال",
            ["موضوع", "تلگرام", "اینستاگرام"],
            [
              ["شروع گفت‌وگو", "کاربر باید اول به ربات پیام بدهد", "پاسخ خودکار معمولاً بعد از پیام یا کامنت کاربر"],
              ["اتصال رسمی", "Bot API تلگرام", "API رسمی متا با حساب حرفه‌ای"],
              ["محدودیت زمانی", "محدودیت در تعداد پیام ارسالی", "بازه‌ی پاسخ ۲۴ ساعته پس از آخرین پیام کاربر"],
            ]),
          p("ابزارهایی که با شبیه‌سازی ورود به حساب کار می‌کنند خطر مسدود شدن حساب را دارند. مسیر رسمی را انتخاب کنید."),
        ),
        s("scenario", "یک سناریوی غربال لید در دایرکت",
          p("فرض کنید فروشگاهی مبلمان سفارشی می‌فروشد. این فقط یک مثال فرضی است:"),
          steps(
            "کاربر می‌نویسد «قیمت این مبل چنده؟» و ربات می‌پرسد چه اندازه و پارچه‌ای مدنظر است.",
            "ربات شهر و زمان موردنظر برای تحویل را می‌پرسد.",
            "اگر کاربر زمان نزدیک و مشخصات روشن داده باشد، گفت‌وگو با برچسب «آماده‌ی خرید» به فروشنده می‌رسد.",
            "اگر فقط در حال بررسی است، کاتالوگ برایش فرستاده می‌شود و پیگیری در CRM ثبت می‌شود.",
          ),
          note("اصل مهم", "همیشه راه رسیدن به آدم را باز بگذارید. رباتی که مشتری را در منو گرفتار کند، فروش را از دست می‌دهد."),
        ),
        s("start", "از کجا شروع کنیم؟",
          p("پیام‌های یک هفته‌ی اخیر را مرور کنید و ده پرسش پرتکرار را بنویسید. جواب دقیق آن‌ها پایه‌ی ربات است. اول همین‌ها را خودکار کنید و بعد سراغ پاسخ‌های هوشمندتر بروید."),
        ),
      ],
      faq: [
        q("ربات تلگرام فروش بدون هوش مصنوعی هم ساخته می‌شود؟", "بله. برای پرسش‌های ثابت، دکمه و پاسخ آماده کافی است. هوش مصنوعی برای فهم متن آزاد به کار می‌آید."),
        q("چت‌بات پیام‌رسان اشتباه نمی‌کند؟", "ممکن است. برای قیمت و موجودی باید از داده‌ی واقعی بخواند و در موارد نامطمئن گفت‌وگو را به آدم بسپارد."),
        q("آیا پاسخ خودکار دایرکت حساب را به خطر می‌اندازد؟", "استفاده از API رسمی و رعایت قوانین متا این خطر را بسیار کم می‌کند؛ ابزارهای غیررسمی پرخطرند."),
      ],
      closing: "اگر پیام‌های تکراری وقت تیم فروش را می‌گیرد، پرسش‌های پرتکرارتان را برایمان بفرستید.",
    },
    en: {
      metaTitle: "Telegram and Instagram reply bots for sales",
      metaDescription:
        "What a Telegram or Instagram reply bot can do for sales, the platform limits to know, and a lead-screening scenario for direct messages.",
      h1: "**Reply bots** for sales on Telegram and Instagram",
      answer:
        "A reply bot answers repeated questions at once, collects the buyer's basics and hands a ready conversation to a person. It does not replace the seller; it frees their time.",
      intro:
        "Many Persian-speaking businesses sell inside messengers. Price, stock and delivery are asked dozens of times a day, and a serious buyer can get lost among those messages. Automatic replies address that.",
      sections: [
        s("jobs", "What does a bot do well?",
          list(
            "Instant answers to frequent questions, outside working hours too.",
            "Collecting what you need: product, city, timing and contact.",
            "Recording the conversation in a CRM.",
            "Handing over to a person when the question is hard or the customer is unhappy.",
          ),
        ),
        s("limits", "Limits to know first",
          table("How the two channels differ",
            ["Topic", "Telegram", "Instagram"],
            [
              ["Starting a chat", "The user has to message the bot first", "Automatic replies usually follow a user's message or comment"],
              ["Official connection", "Telegram Bot API", "Meta's official API with a professional account"],
              ["Timing", "Limits on how many messages can be sent", "A 24-hour reply window after the user's last message"],
            ]),
          p("Tools that work by imitating a login risk getting the account blocked. Use the official route."),
        ),
        s("scenario", "A lead-screening scenario in DMs",
          p("Imagine a shop selling made-to-order sofas. This is a hypothetical example:"),
          steps(
            "A user asks for the price and the bot asks which size and fabric they have in mind.",
            "The bot asks for the city and the delivery date they want.",
            "With a near date and clear details, the chat reaches a salesperson marked ready to buy.",
            "If they are only browsing, a catalogue is sent and a follow-up is logged in the CRM.",
          ),
          note("The key rule", "Always leave a way to reach a person. A bot that traps customers in menus loses sales."),
        ),
        s("start", "Where to start",
          p("Go through last week's messages and write down the ten most frequent questions. Accurate answers to them are the base of the bot. Automate those first, then move on to smarter replies."),
        ),
      ],
      faq: [
        q("Can a sales bot be built without AI?", "Yes. Buttons and prepared answers cover fixed questions; AI helps with free text."),
        q("Can a chatbot get things wrong?", "It can. Prices and stock must come from real data, and uncertain cases should go to a person."),
        q("Do automatic DM replies put the account at risk?", "Using the official API within Meta's rules keeps the risk low; unofficial tools are risky."),
      ],
      closing: "If repeated messages eat your sales team's time, send us your most common questions.",
    },
  },
  {
    ...base,
    slug: "mobile-site-speed",
    author: "Amirhossein Bazdar|امیرحسین بازدار",
    category: "web",
    minutes: 6,
    keyword: "سرعت سایت",
    links: [{ href: "/services/website-design", en: "Website design service", fa: "خدمت طراحی سایت" }],
    fa: {
      metaTitle: "سرعت سایت در موبایل و Core Web Vitals",
      metaDescription:
        "کند بودن سایت در موبایل فروش و رتبه را کم می‌کند. Core Web Vitals چیست، چطور سرعت سایت را اندازه بگیرید و از کجا افزایش سرعت سایت را شروع کنید.",
      h1: "**سرعت سایت** در موبایل: چرا فروش و رتبه‌ی شما را می‌خورد؟",
      answer:
        "سرعت سایت روی موبایل مهم است، چون کاربر منتظر صفحه‌ی کند نمی‌ماند و گوگل تجربه‌ی صفحه را در رتبه‌بندی در نظر می‌گیرد. سه شاخص Core Web Vitals نشان می‌دهند مشکل از بارگذاری، پاسخ‌گویی یا پرش صفحه است.",
      intro:
        "سایتی که روی لپ‌تاپ دفتر سریع است، روی گوشی میان‌رده و اینترنت همراه ممکن است کند باشد. خریدار شما در حالت دوم است. پس سرعت را همان‌جا اندازه بگیرید.",
      sections: [
        s("vitals", "Core Web Vitals چیست؟",
          table("سه شاخص اصلی و حد مطلوب گوگل",
            ["شاخص", "چه چیزی را می‌سنجد", "حد خوب"],
            [
              ["LCP", "زمان نمایش بزرگ‌ترین بخش صفحه", "حداکثر ۲٫۵ ثانیه"],
              ["INP", "سرعت واکنش صفحه به لمس و کلیک", "حداکثر ۲۰۰ میلی‌ثانیه"],
              ["CLS", "میزان جابه‌جا شدن ناگهانی محتوا", "حداکثر ۰٫۱"],
            ]),
          p("گوگل این حدها را روی داده‌ی بیشتر بازدیدهای واقعی می‌سنجد، نه فقط یک آزمایش در دفتر شما."),
        ),
        s("measure", "چطور اندازه بگیریم؟",
          steps(
            "صفحه‌های مهم (اصلی، محصول، فرم تماس) را در PageSpeed Insights و در حالت موبایل آزمایش کنید.",
            "گزارش Core Web Vitals در Search Console را ببینید که بر پایه‌ی بازدیدهای واقعی است.",
            "عدد پیش از تغییر را ثبت کنید و بعد از هر اصلاح دوباره بسنجید.",
          ),
          p("امتیاز کلی آزمایشگاهی با هر بار اجرا کمی تغییر می‌کند؛ روند و داده‌ی واقعی مهم‌تر است."),
        ),
        s("causes", "دلایل رایج کند بودن سایت در موبایل",
          list(
            "تصویرهای بزرگ و فشرده‌نشده.",
            "اسکریپت‌های زیاد از سرویس‌های بیرونی، مثل چت، تبلیغ و آمار.",
            "قالب و افزونه‌های سنگین که بیشتر کدشان استفاده نمی‌شود.",
            "فونت‌های متعدد که دیر بارگذاری می‌شوند.",
            "سرور کند یا نبود کش.",
          ),
        ),
        s("fix", "از کجا شروع کنیم؟",
          p("اول ارزان‌ترین و مؤثرترین‌ها: تصویرها را فشرده و هم‌اندازه‌ی نمایش کنید، برای تصویرها و تبلیغ‌ها از قبل جا بگذارید تا صفحه نپرد و اسکریپت‌های بیهوده را حذف کنید. بعد سراغ کش، میزبانی و در نهایت بازنویسی بخش‌های سنگین بروید."),
          note("وعده‌ی عددی ندهید و نگیرید", "پیش از دیدن سایت نمی‌توان گفت چقدر سریع‌تر می‌شود. اندازه‌گیری پیش و پس از کار تنها معیار قابل اعتماد است."),
        ),
      ],
      faq: [
        q("افزایش سرعت سایت رتبه را تضمین می‌کند؟", "خیر. سرعت یکی از عوامل است و محتوای مرتبط همچنان مهم‌ترین است؛ ولی کندی می‌تواند به تجربه‌ی کاربر و فروش آسیب بزند."),
        q("امتیاز ۱۰۰ در PageSpeed لازم است؟", "نه. قرار گرفتن شاخص‌های واقعی در محدوده‌ی خوب مهم‌تر از عدد کامل است."),
        q("هر چند وقت سرعت را بررسی کنیم؟", "پس از هر تغییر بزرگ و در حالت عادی هر ماه یک نگاه به گزارش Search Console کافی است."),
      ],
      closing: "اگر سایتتان روی گوشی کند است، آدرسش را بفرستید تا با هم گزارشش را بخوانیم.",
    },
    en: {
      metaTitle: "Mobile site speed and Core Web Vitals",
      metaDescription:
        "A slow mobile site costs visitors and can hurt rankings. What Core Web Vitals measure, how to test your pages and where to start fixing them.",
      h1: "**Mobile site speed**: why it costs you sales and rankings",
      answer:
        "Speed matters on phones because visitors do not wait for slow pages and Google considers page experience in ranking. The three Core Web Vitals show whether the problem is loading, responsiveness or layout jumps.",
      intro:
        "A site that is quick on the office laptop can be slow on a mid-range phone on mobile data. That second case is your buyer, so measure there.",
      sections: [
        s("vitals", "What are Core Web Vitals?",
          table("The three metrics and Google's good thresholds",
            ["Metric", "What it measures", "Good"],
            [
              ["LCP", "When the largest part of the page appears", "2.5 s or less"],
              ["INP", "How quickly the page responds to taps and clicks", "200 ms or less"],
              ["CLS", "How much content jumps unexpectedly", "0.1 or less"],
            ]),
          p("Google judges these on most real visits, not a single test in your office."),
        ),
        s("measure", "How to measure",
          steps(
            "Test key pages (home, product, contact form) in PageSpeed Insights in mobile mode.",
            "Read the Core Web Vitals report in Search Console, which uses real visits.",
            "Record the numbers before changing anything and test again after each fix.",
          ),
          p("The lab score varies slightly between runs; the trend and real-user data matter more."),
        ),
        s("causes", "Common causes of a slow mobile site",
          list(
            "Large, uncompressed images.",
            "Many third-party scripts such as chat, ads and analytics.",
            "Heavy themes and plugins whose code mostly goes unused.",
            "Several fonts that load late.",
            "A slow server or no caching.",
          ),
        ),
        s("fix", "Where to start",
          p("Begin with the cheap, effective fixes: compress and resize images, reserve space for images and ads so nothing jumps, and drop needless scripts. Then look at caching and hosting, and finally rewrite the heavy parts."),
          note("Do not promise or accept a number", "Nobody can say how much faster a site will be before looking at it. Measuring before and after is the reliable test."),
        ),
      ],
      faq: [
        q("Does a faster site guarantee higher rankings?", "No. Speed is one factor and relevant content still matters most, though slowness hurts experience and sales."),
        q("Do you need a PageSpeed score of 100?", "No. Real metrics in the good range matter more than a perfect score."),
        q("How often should speed be checked?", "After every major change, and otherwise a monthly look at the Search Console report is enough."),
      ],
      closing: "If your site is slow on phones, send us the address and we will read the report together.",
    },
  },
];

/** Content plan rows 2, 3, 5, 6 and 11. No prices, figures or results beyond what the site already states. */
const batch3 = { status: "published" as const, published: "2026-12-27", updated: "2026-12-27" };

planPosts.push(
  {
    ...batch3,
    slug: "business-automation-cost",
    author: "Iman Niknam|ایمان نیک‌نام",
    category: "ai",
    minutes: 5,
    keyword: "هزینه اتوماسیون کسب و کار",
    links: [
      { href: "/offers", en: "Packages and ways to start", fa: "پکیج‌ها و راه‌های شروع" },
      { href: "/contact", en: "Ask for a quote", fa: "درخواست قیمت" },
      { href: "/services/ai-automation", en: "AI automation service", fa: "خدمت اتوماسیون هوش مصنوعی" },
    ],
    fa: {
      metaTitle: "هزینه اتوماسیون کسب‌وکار چقدر است؟",
      metaDescription:
        "هزینه اتوماسیون کسب و کار به تعداد مسیرها، اتصال‌ها و هزینه‌ی ماهانه‌ی ابزارها بستگی دارد. عوامل قیمت ایجنت و چت‌بات و زمان اجرا را بشناسید.",
      h1: "**هزینه اتوماسیون کسب و کار** و ایجنت هوش مصنوعی چقدر است؟",
      answer:
        "هزینه اتوماسیون کسب و کار عدد ثابتی ندارد. سه چیز آن را می‌سازد: ساخت مسیرها، اتصال به ابزارهای فعلی شما و هزینه‌ی جاری سرور و مدل هوش مصنوعی. قیمت قطعی بعد از دیدن فرایند و پیش از پرداخت، مکتوب اعلام می‌شود.",
      intro:
        "هر کس پیش از دیدن کارتان قیمت دقیق بدهد، حدس زده است. ولی می‌توانید بفهمید پول کجا خرج می‌شود تا پیشنهادها را درست مقایسه کنید.",
      sections: [
        s("factors", "چه چیزهایی قیمت را تعیین می‌کند؟",
          table("عوامل مؤثر بر هزینه‌ی اتوماسیون", ["عامل", "اثر آن بر هزینه"], [
            ["تعداد مسیرها", "هر گردش‌کار جدا طراحی، آزمایش و مستند می‌شود"],
            ["اتصال‌ها", "ابزاری که API خوب ندارد وقت بیشتری می‌گیرد"],
            ["تصمیم هوشمند", "وقتی سیستم باید متن را بفهمد، مدل هوش مصنوعی و ارزیابی پاسخ لازم است"],
            ["کیفیت داده", "داده‌ی پراکنده و تکراری اول باید مرتب شود"],
            ["تحویل و پشتیبانی", "آموزش تیم، پشتیبان‌گیری و رسیدگی به خطاها"],
          ]),
        ),
        s("running", "هزینه‌ی یک‌بار و هزینه‌ی ماهانه را جدا ببینید",
          p("ساخت سیستم یک هزینه‌ی مشخص است. بعد از تحویل، سرور، اشتراک ابزارها و مصرف مدل هوش مصنوعی هزینه‌ی جاری دارند. پیشنهادی که این دو را جدا ننوشته باشد، مقایسه‌شدنی نیست."),
          p("ساختن روی ابزاری که می‌شود روی سرور خودتان نصب کرد، مثل n8n، وابستگی به اشتراک ماهانه‌ی گران را کم می‌کند؛ در عوض نگهداری سرور به عهده‌ی شما یا پیمانکار است."),
        ),
        s("time", "اجرا چقدر طول می‌کشد؟",
          p("دوره‌ی اتوماسیون ما ۲ تا ۴ هفته است. مسیر کوچک و روشن به ابتدای این بازه نزدیک است و کاری که چند اتصال و تصمیم هوشمند دارد به انتهای آن."),
          note("از کوچک شروع کنید", "مسیری را انتخاب کنید که فراموشی در آن بیشترین ضرر را دارد. نتیجه‌ی همان مسیر معیار خوبی برای تصمیم بعدی است."),
        ),
        s("quote", "پیش از گرفتن قیمت چه چیزی آماده کنیم؟",
          list(
            "فهرست کارهایی که هر روز با دست تکرار می‌شوند.",
            "ابزارهایی که الان استفاده می‌کنید، حتی اگر فقط اکسل و پیام‌رسان است.",
            "تعداد تقریبی پیام یا درخواست در هفته.",
            "اینکه موفقیت را با چه چیزی می‌سنجید: پاسخ سریع‌تر، پیگیری کامل یا وقت آزادشده.",
          ),
        ),
      ],
      faq: [
        q("هزینه‌ی n8n چقدر است؟", "نسخه‌ی قابل نصب روی سرور خودتان برای بیشتر کاربردهای داخلی اشتراک ندارد و هزینه‌اش سرور و نگهداری است؛ نسخه‌ی ابری اشتراکی است."),
        q("آیا اتوماسیون ارزان‌تر از استخدام است؟", "مقایسه‌ی درست، هزینه‌ی سیستم با وقتی است که تیم صرف کار تکراری می‌کند. آن ساعت‌ها را یک هفته یادداشت کنید و بعد تصمیم بگیرید."),
        q("چرا قیمت آماده روی سایت ندارید؟", "چون دو کسب‌وکار با یک عنوان یکسان، مسیرها و ابزارهای متفاوتی دارند. عدد آماده یا زیادی بالا می‌شود یا وسط کار تغییر می‌کند."),
      ],
      closing: "فهرست کارهای تکراری‌تان را بفرستید تا بگوییم از کدام شروع کنید.",
    },
    en: {
      metaTitle: "What does business automation cost?",
      metaDescription:
        "Business automation cost depends on the number of workflows, integrations and monthly tool fees. See what drives the price of an AI agent or chatbot.",
      h1: "What do **business automation** and AI agents cost?",
      answer:
        "Business automation has no fixed price. Three things build it: the workflows, the connections to your current tools and the running cost of servers and AI models. A firm quote is given in writing after seeing the process and before payment.",
      intro:
        "Anyone who quotes an exact price before seeing your work is guessing. You can still learn where the money goes, so you can compare offers properly.",
      sections: [
        s("factors", "What decides the price?",
          table("Factors behind automation cost", ["Factor", "Effect on cost"], [
            ["Number of workflows", "Each one is designed, tested and documented separately"],
            ["Integrations", "A tool without a good API takes longer"],
            ["Smart decisions", "When the system must understand text, it needs an AI model and answer checks"],
            ["Data quality", "Scattered, duplicated data has to be cleaned first"],
            ["Handover and support", "Team training, backups and error handling"],
          ]),
        ),
        s("running", "Separate one-off cost from monthly cost",
          p("Building the system is a defined cost. After handover, the server, tool subscriptions and AI model usage are ongoing. An offer that does not list the two separately cannot be compared."),
          p("Building on a tool you can host yourself, such as n8n, reduces dependence on expensive subscriptions, but someone has to look after the server."),
        ),
        s("time", "How long does it take?",
          p("Our automation sprint runs 2 to 4 weeks. A small, clear path sits at the start of that range; work with several integrations and smart decisions sits at the end."),
          note("Start small", "Pick the path where forgetting costs you the most. Its outcome is a good basis for the next decision."),
        ),
        s("quote", "What to prepare before asking for a quote",
          list(
            "The jobs your team repeats by hand every day.",
            "The tools you use now, even if only spreadsheets and messengers.",
            "Roughly how many messages or requests arrive each week.",
            "How you will judge success: faster replies, complete follow-up or time freed.",
          ),
        ),
      ],
      faq: [
        q("How much does n8n cost?", "The self-hosted edition has no subscription for most internal uses, so you pay for the server and upkeep; the cloud edition is a subscription."),
        q("Is automation cheaper than hiring?", "Compare the system's cost with the time your team spends on repetitive work. Log those hours for a week, then decide."),
        q("Why is there no price list on the site?", "Two businesses with the same label have different paths and tools. A ready figure would be too high or would change midway."),
      ],
      closing: "Send us your repeated jobs and we will tell you which to start with.",
    },
  },
  {
    ...batch3,
    slug: "custom-website-vs-wordpress",
    author: "Amirhossein Bazdar|امیرحسین بازدار",
    category: "web",
    minutes: 5,
    keyword: "سایت اختصاصی یا وردپرس",
    links: [
      { href: "/services/website-design", en: "Website design service", fa: "خدمت طراحی سایت" },
      { href: "/guides/website-design-cost", en: "Guide: website design cost", fa: "راهنما: قیمت طراحی سایت" },
      { href: "/guides/migrate-wordpress-to-nextjs", en: "Guide: moving off WordPress", fa: "راهنما: انتقال سایت از وردپرس" },
    ],
    fa: {
      metaTitle: "سایت اختصاصی یا وردپرس؟ کدام بهتر است",
      metaDescription:
        "سایت اختصاصی یا وردپرس؟ مقایسه‌ی صادقانه‌ی سرعت، امنیت، سئو، هزینه‌ی نگهداری و ویرایش محتوا، با نشانه‌هایی که می‌گویند کدام به کار شما می‌آید.",
      h1: "**سایت اختصاصی یا وردپرس**؟ کدام برای کسب‌وکار شما بهتر است",
      answer:
        "سایت اختصاصی یا وردپرس؟ اگر وبلاگ یا سایت معرفی ساده می‌خواهید و بودجه محدود است، وردپرس انتخاب خوبی است. اگر مسیر فروش خاص، سرعت بالا، اتصال به سیستم‌های داخلی یا ظاهر متمایز لازم دارید، ساخت اختصاصی ارزشش را دارد.",
      intro:
        "تفاوت وردپرس و کدنویسی اختصاصی در این نیست که یکی «خوب» و دیگری «بد» است. یکی مجموعه‌ای آماده است که تنظیمش می‌کنید و دیگری چیزی که برای کار شما ساخته می‌شود.",
      sections: [
        s("compare", "مقایسه‌ی دو راه",
          table("وردپرس در برابر ساخت اختصاصی", ["موضوع", "وردپرس", "اختصاصی"], [
            ["زمان شروع", "سریع", "طولانی‌تر"],
            ["سرعت سایت", "به قالب و افزونه‌ها وابسته است", "فقط کد لازم بارگذاری می‌شود"],
            ["امنیت", "به‌روزرسانی مداوم هسته و افزونه‌ها لازم است", "اجزای بیرونی کمتر، ولی نگهداری همچنان لازم است"],
            ["ویرایش محتوا", "پنل آشنا و آماده", "با یک سیستم مدیریت محتوا فراهم می‌شود"],
            ["امکان تازه", "با افزونه، تا جایی که افزونه اجازه دهد", "همان‌طور که می‌خواهید ساخته می‌شود"],
          ]),
        ),
        s("wordpress", "چه وقت وردپرس کافی است؟",
          list(
            "سایت معرفی یا وبلاگی که امکانات خاصی ندارد.",
            "وقتی باید خیلی زود منتشر شوید و بازار را بسنجید.",
            "وقتی کسی در تیم با وردپرس کار کرده و خودش نگهش می‌دارد.",
          ),
        ),
        s("custom", "چه وقت سایت اختصاصی سود بیشتری دارد؟",
          list(
            "مشتری باید مسیری را طی کند که قالب‌ها ندارند: رزرو، محاسبه، پیکربندی محصول.",
            "سایت باید به CRM، انبار یا اتوماسیون وصل شود.",
            "کندی قالب روی موبایل به فروش آسیب می‌زند.",
            "می‌خواهید ظاهر سایت شبیه صدها سایت دیگر نباشد.",
          ),
          note("اگر الان وردپرس دارید", "لازم نیست همه‌چیز را دور بریزید. اول مشخص کنید مشکل از قالب و افزونه است یا از خود پلتفرم. اگر مهاجرت کردید، ریدایرکت آدرس‌ها را فراموش نکنید."),
        ),
      ],
      faq: [
        q("طراحی سایت بدون قالب یعنی چه؟", "یعنی ظاهر و ساختار صفحه‌ها از صفر برای برند و محتوای شما طراحی و کدنویسی می‌شود، نه اینکه قالب آماده‌ای شخصی‌سازی شود."),
        q("وردپرس برای سئو بد است؟", "نه. سایت وردپرسی مرتب می‌تواند رتبه‌ی خوبی بگیرد. مشکل معمولاً از قالب سنگین، افزونه‌های زیاد و محتوای ضعیف است."),
        q("در سایت اختصاصی خودم می‌توانم متن‌ها را تغییر دهم؟", "بله، به شرطی که سیستم مدیریت محتوا جزو پروژه باشد. این را پیش از قرارداد بنویسید."),
      ],
      closing: "آدرس سایت فعلی یا ایده‌تان را بفرستید تا صادقانه بگوییم کدام راه مناسب است.",
    },
    en: {
      metaTitle: "Custom website or WordPress? How to choose",
      metaDescription:
        "Custom website or WordPress: an honest comparison of speed, security, SEO, upkeep and content editing, with the signs that point to each choice.",
      h1: "**Custom website or WordPress**: which suits your business?",
      answer:
        "For a simple brochure site or blog on a tight budget, WordPress is a good choice. If you need a particular sales path, high speed, links to internal systems or a distinct look, a custom build earns its cost.",
      intro:
        "The difference is not that one is good and the other bad. One is a ready kit you configure; the other is made for how you work.",
      sections: [
        s("compare", "The two routes side by side",
          table("WordPress compared with a custom build", ["Topic", "WordPress", "Custom"], [
            ["Time to start", "Fast", "Longer"],
            ["Site speed", "Depends on theme and plugins", "Only the needed code loads"],
            ["Security", "Core and plugins need constant updates", "Fewer outside parts, though upkeep is still needed"],
            ["Editing content", "Familiar built-in panel", "Provided by a content management system"],
            ["New features", "Plugins, as far as they allow", "Built the way you want"],
          ]),
        ),
        s("wordpress", "When is WordPress enough?",
          list(
            "A brochure site or blog with no special features.",
            "When you must launch very soon and test the market.",
            "When someone on the team knows WordPress and will maintain it.",
          ),
        ),
        s("custom", "When does a custom site pay off?",
          list(
            "Customers need a path themes lack: booking, calculation, product configuration.",
            "The site must connect to a CRM, stock system or automation.",
            "A slow theme on phones is hurting sales.",
            "You do not want to look like hundreds of other sites.",
          ),
          note("If you already run WordPress", "You need not throw it all away. First find out whether the trouble is the theme and plugins or the platform itself. If you migrate, redirect the old addresses."),
        ),
      ],
      faq: [
        q("What does a website without a theme mean?", "Layout and structure are designed and coded from scratch for your brand and content instead of adapting a ready theme."),
        q("Is WordPress bad for SEO?", "No. A tidy WordPress site can rank well. Trouble usually comes from heavy themes, many plugins and weak content."),
        q("Can I edit text on a custom site myself?", "Yes, if a content management system is part of the project. Put that in writing before signing."),
      ],
      closing: "Send us your current site or idea and we will tell you honestly which route fits.",
    },
  },
  {
    ...batch3,
    slug: "what-is-an-ai-agent",
    author: "Sina Razi|سینا راضی",
    category: "ai",
    minutes: 5,
    keyword: "ایجنت هوش مصنوعی چیست",
    links: [
      { href: "/services/ai-automation", en: "AI automation service", fa: "خدمت اتوماسیون هوش مصنوعی" },
      { href: "/services/ai-automation/chatbot", en: "AI chatbot service", fa: "خدمت چت‌بات هوش مصنوعی" },
      { href: "/blog/business-automation-cost", en: "What automation costs", fa: "هزینه‌ی اتوماسیون چقدر است؟" },
    ],
    fa: {
      metaTitle: "ایجنت هوش مصنوعی چیست؟ فرق با چت‌بات",
      metaDescription:
        "ایجنت هوش مصنوعی چیست و چه فرقی با چت‌بات دارد؟ اجزای یک AI Agent، کاربردهایش در کسب‌وکار و مرزهایی که باید پیش از استفاده تعیین کنید.",
      h1: "**ایجنت هوش مصنوعی چیست** و چه فرقی با چت‌بات دارد؟",
      answer:
        "ایجنت هوش مصنوعی چیست؟ برنامه‌ای که هدفی می‌گیرد، قدم‌ها را انتخاب می‌کند و با ابزارها کار انجام می‌دهد، مثلاً پیام را می‌خواند، CRM را جست‌وجو می‌کند و وقت جلسه پیشنهاد می‌دهد. چت‌بات بیشتر گفت‌وگو می‌کند؛ ایجنت اقدام هم می‌کند.",
      intro:
        "«AI Agent» یا عامل هوش مصنوعی این روزها زیاد شنیده می‌شود و گاهی هر چت‌باتی را ایجنت می‌نامند. دانستن تفاوت کمک می‌کند چیزی بخرید که واقعاً لازم دارید.",
      sections: [
        s("difference", "تفاوت ایجنت و چت‌بات",
          table("چت‌بات، اتوماسیون و ایجنت", ["نوع", "کار اصلی", "وقتی مسیر روشن نیست"], [
            ["چت‌بات", "پاسخ دادن به پرسش", "جواب می‌دهد یا به آدم می‌سپارد"],
            ["اتوماسیون", "اجرای مسیر ثابت", "متوقف می‌شود یا خطا می‌دهد"],
            ["ایجنت", "رسیدن به هدف با ابزارها", "قدم بعدی را انتخاب می‌کند"],
          ]),
        ),
        s("parts", "یک ایجنت از چه ساخته می‌شود؟",
          list(
            "مدل زبانی که متن را می‌فهمد و تصمیم پیشنهاد می‌دهد.",
            "ابزارها: جست‌وجو در داده، ثبت در CRM، ارسال پیام.",
            "دستور و مرزها: چه کاری مجاز است و چه کاری نه.",
            "حافظه یا تاریخچه‌ی همان گفت‌وگو و مشتری.",
            "ثبت رویدادها تا بشود دید چرا کاری انجام شده است.",
          ),
        ),
        s("uses", "کاربرد ایجنت در کسب‌وکار",
          list(
            "دسته‌بندی پیام‌های ورودی و تهیه‌ی پیش‌نویس پاسخ.",
            "جمع کردن اطلاعات اولیه‌ی مشتری پیش از تماس فروشنده.",
            "خلاصه کردن پرونده‌ها و گزارش روزانه.",
            "جست‌وجو در اسناد داخلی و جواب دادن با ذکر منبع.",
          ),
        ),
        s("limits", "کجا نباید تنها رهایش کرد؟",
          p("مدل می‌تواند با اطمینان اشتباه بگوید. برای قرارداد، پرداخت، قیمت و هر کار برگشت‌ناپذیر، تأیید آدم را در مسیر نگه دارید. دسترسی ایجنت هم باید حداقلی باشد."),
          note("آزمون ساده", "اگر می‌توانید مسیر کار را کامل روی کاغذ بنویسید، اتوماسیون ثابت ارزان‌تر و قابل‌اعتمادتر است. ایجنت برای جایی است که ورودی‌ها متنوع‌اند."),
        ),
      ],
      faq: [
        q("ایجنت هوش مصنوعی فارسی می‌فهمد؟", "مدل‌های امروزی فارسی را تا حد خوبی می‌فهمند، ولی باید با پیام‌های واقعی مشتریان خودتان آزمایش شود."),
        q("برای ساخت ایجنت داده‌ی زیادی لازم است؟", "معمولاً نه. اطلاعات درست و مرتب درباره‌ی محصول، قوانین و چند نمونه‌ی پاسخ برای شروع کافی است."),
        q("ایجنت جای کارمند را می‌گیرد؟", "بخشی از کار تکراری را برمی‌دارد. قضاوت، مذاکره و مسئولیت همچنان با آدم است."),
      ],
      closing: "بگویید کدام کار تیم‌تان پر از متن و تکرار است تا بررسی کنیم ایجنت لازم دارد یا اتوماسیون ساده.",
    },
    en: {
      metaTitle: "What is an AI agent? Agents vs chatbots",
      metaDescription:
        "What an AI agent is, how it differs from a chatbot, what it is made of, where a business can use one and the limits to set before you do.",
      h1: "What is an **AI agent**, and how is it different from a chatbot?",
      answer:
        "An AI agent is a program that takes a goal, chooses the steps and uses tools to act, for example reading a message, searching the CRM and proposing a meeting time. A chatbot mainly talks; an agent also acts.",
      intro:
        "The term is everywhere and some chatbots are sold as agents. Knowing the difference helps you buy what you actually need.",
      sections: [
        s("difference", "Agent, chatbot and automation",
          table("Three kinds of system", ["Kind", "Main job", "When the path is unclear"], [
            ["Chatbot", "Answering questions", "Replies or hands over"],
            ["Automation", "Running a fixed path", "Stops or raises an error"],
            ["Agent", "Reaching a goal with tools", "Chooses the next step"],
          ]),
        ),
        s("parts", "What is an agent made of?",
          list(
            "A language model that reads text and proposes decisions.",
            "Tools: searching data, writing to the CRM, sending messages.",
            "Instructions and limits on what it may and may not do.",
            "Memory of the conversation and the customer.",
            "Logs, so you can see why something was done.",
          ),
        ),
        s("uses", "Where businesses use agents",
          list(
            "Sorting incoming messages and drafting replies.",
            "Collecting a lead's basics before a salesperson calls.",
            "Summarising records and producing a daily report.",
            "Searching internal documents and answering with the source.",
          ),
        ),
        s("limits", "Where it should not work alone",
          p("A model can be confidently wrong. For contracts, payments, prices and anything irreversible, keep a person's approval in the path, and give the agent the least access it needs."),
          note("A simple test", "If you can write the whole path on paper, fixed automation is cheaper and more reliable. An agent is for varied input."),
        ),
      ],
      faq: [
        q("Do AI agents understand Persian?", "Current models handle Persian reasonably well, but test them on your own customers' real messages."),
        q("Do you need a lot of data to build one?", "Usually not. Accurate, tidy information about products and rules plus a few sample answers is enough to start."),
        q("Will an agent replace staff?", "It takes over part of the repetitive work. Judgement, negotiation and responsibility stay with people."),
      ],
      closing: "Tell us which job is full of text and repetition and we will see whether it needs an agent or plain automation.",
    },
  },
  {
    ...batch3,
    slug: "how-to-choose-a-web-agency",
    author: "Hafez Modirrousta|حافظ مدیرروستا",
    category: "web",
    minutes: 5,
    keyword: "انتخاب شرکت طراحی سایت",
    links: [
      { href: "/services/website-design", en: "Website design service", fa: "خدمت طراحی سایت" },
      { href: "/work", en: "Our work", fa: "نمونه‌کارها" },
      { href: "/contact", en: "Ask us the nine questions", fa: "این سؤال‌ها را از ما بپرسید" },
    ],
    fa: {
      metaTitle: "انتخاب شرکت طراحی سایت: ۹ سؤال مهم",
      metaDescription:
        "انتخاب شرکت طراحی سایت پیش از امضای قرارداد: ۹ سؤال درباره‌ی نمونه‌کار، مالکیت کد و دامنه، سئو، قیمت، زمان تحویل و پشتیبانی که باید بپرسید.",
      h1: "**انتخاب شرکت طراحی سایت**: ۹ سؤالی که پیش از قرارداد باید بپرسید",
      answer:
        "برای انتخاب شرکت طراحی سایت به‌جای ادعای «بهترین»، پاسخ روشن به مالکیت، محدوده‌ی کار، زمان، قیمت و پشتیبانی را ملاک بگذارید. نمونه‌کارها را خودتان روی موبایل باز کنید و همه‌چیز را مکتوب بگیرید.",
      intro:
        "بیشتر اختلاف‌ها بعد از شروع کار از چیزهایی است که هیچ‌کس نپرسیده بود. این ۹ سؤال را از هر گزینه، از جمله خود ما، بپرسید.",
      sections: [
        s("questions", "۹ سؤال پیش از امضا",
          steps(
            "کدام سایت‌ها را ساخته‌اید و الان کدامشان فعال است؟",
            "چه کسانی واقعاً روی پروژه‌ی من کار می‌کنند؟",
            "سایت با قالب آماده ساخته می‌شود یا اختصاصی؟",
            "دامنه، هاست، کد و حساب‌ها به نام چه کسی ثبت می‌شوند؟",
            "دقیقاً چه چیزی در قیمت هست و چه چیزی نیست؟",
            "زمان تحویل هر مرحله چیست و من چه چیزی باید آماده کنم؟",
            "برای سئو از ابتدا چه کاری انجام می‌دهید؟",
            "خودم چطور متن و محصول را تغییر می‌دهم؟",
            "پس از تحویل، خطاها و تغییرها چطور رسیدگی می‌شوند؟",
          ),
        ),
        s("answers", "پاسخ خوب چه شکلی است؟",
          table("نشانه‌ها", ["نشانه‌ی خوب", "زنگ خطر"], [
            ["نمونه‌ی زنده که می‌توانید باز کنید", "فقط تصویر، بدون آدرس"],
            ["مالکیت به نام شما", "دامنه به نام پیمانکار"],
            ["محدوده و قیمت مکتوب", "«حالا شروع کنیم، بعد می‌گوییم»"],
            ["توضیح کارهای سئوی فنی", "تضمین رتبه‌ی اول گوگل"],
          ]),
          note("درباره‌ی تضمین رتبه", "هیچ‌کس رتبه‌ی گوگل را در اختیار ندارد. آنچه می‌شود تعهد داد کیفیت فنی، ساختار و محتوا است."),
        ),
        s("contract", "در قرارداد چه بنویسیم؟",
          list(
            "فهرست صفحه‌ها و امکانات.",
            "مراحل، زمان‌ها و معیار تأیید هر مرحله.",
            "مالکیت کد، طرح، دامنه و داده.",
            "شرایط تغییر درخواست‌ها و پشتیبانی پس از تحویل.",
          ),
        ),
      ],
      faq: [
        q("بهترین شرکت طراحی سایت کدام است؟", "پاسخ یکسانی برای همه ندارد. شرکتی مناسب است که کارهای مشابه نیاز شما را ساخته و شرایطش را روشن می‌نویسد."),
        q("طراح سایت آزادکار بهتر است یا شرکت؟", "برای کار کوچک، فرد ماهر کافی است. وقتی طراحی، برنامه‌نویسی، سئو و پشتیبانی با هم لازم است، تیم ریسک کمتری دارد."),
        q("ارزان‌ترین پیشنهاد را بپذیرم؟", "اول محدوده‌ها را کنار هم بگذارید. پیشنهاد ارزان‌تر گاهی انتقال سئو، آموزش یا پشتیبانی را ندارد."),
      ],
      closing: "این ۹ سؤال را از ما هم بپرسید؛ پاسخ‌ها را مکتوب می‌دهیم.",
    },
    en: {
      metaTitle: "How to choose a web agency: 9 questions",
      metaDescription:
        "Choosing a website design company: nine questions on past work, ownership of code and domain, SEO, price, timing and support to ask before signing.",
      h1: "**How to choose a web agency**: nine questions before you sign",
      answer:
        "Ignore claims of being the best and judge the clarity of answers on ownership, scope, timing, price and support. Open past work on your own phone and get everything in writing.",
      intro:
        "Most disputes come from things nobody asked. Put these nine questions to every option, including us.",
      sections: [
        s("questions", "Nine questions before signing",
          steps(
            "Which sites have you built, and which are live today?",
            "Who will actually work on my project?",
            "Is it built on a ready theme or made to order?",
            "In whose name are the domain, hosting, code and accounts registered?",
            "What exactly is in the price, and what is not?",
            "When is each stage due, and what must I prepare?",
            "What do you do for SEO from the start?",
            "How will I change text and products myself?",
            "After launch, how are bugs and changes handled?",
          ),
        ),
        s("answers", "What a good answer looks like",
          table("Signals", ["Good sign", "Warning"], [
            ["Live examples you can open", "Pictures only, no address"],
            ["Ownership in your name", "Domain held by the supplier"],
            ["Written scope and price", "Start now, details later"],
            ["Explains technical SEO work", "Guarantees first place on Google"],
          ]),
          note("On ranking guarantees", "Nobody controls Google's ranking. What can be promised is technical quality, structure and content."),
        ),
        s("contract", "What to put in the contract",
          list(
            "The list of pages and features.",
            "Stages, dates and what counts as approval.",
            "Ownership of code, design, domain and data.",
            "How change requests and support work after handover.",
          ),
        ),
      ],
      faq: [
        q("Which is the best web design company?", "There is no single answer. The right one has built things like yours and writes its terms clearly."),
        q("Freelancer or agency?", "A skilled individual is enough for small work. When design, development, SEO and support are all needed, a team carries less risk."),
        q("Should I take the cheapest offer?", "Compare scopes first. A cheaper offer sometimes leaves out SEO migration, training or support."),
      ],
      closing: "Ask us these nine questions too; we will answer in writing.",
    },
  },
  {
    ...batch3,
    slug: "what-is-n8n",
    author: "Iman Niknam|ایمان نیک‌نام",
    category: "ai",
    minutes: 4,
    keyword: "n8n چیست",
    links: [
      { href: "/services/ai-automation/n8n", en: "n8n automation service", fa: "خدمت اتوماسیون n8n" },
      { href: "/work/ai-real-estate-os", en: "Case study built on n8n", fa: "نمونه‌کار ساخته‌شده با n8n" },
      { href: "/guides/lead-follow-up-automation-n8n", en: "Guide: lead follow-up with n8n", fa: "راهنما: پیگیری لید با n8n" },
    ],
    fa: {
      metaTitle: "n8n چیست؟ راهنمای ساده برای مدیران",
      metaDescription:
        "n8n چیست و به چه کار می‌آید؟ توضیح ساده‌ی گردش‌کار، کاربردهای n8n در فروش و پشتیبانی، تفاوتش با Zapier و Make و چیزهایی که پیش از شروع بدانید.",
      h1: "**n8n چیست**؟ راهنمای ساده برای مدیران و صاحبان کسب‌وکار",
      answer:
        "n8n چیست؟ ابزاری برای ساخت گردش‌کار خودکار است که برنامه‌های مختلف را به هم وصل می‌کند: اتفاقی در یکی می‌افتد و کارهای بعدی در بقیه خودکار انجام می‌شود. می‌توان آن را روی سرور خودتان نصب کرد.",
      intro:
        "لازم نیست برنامه‌نویس باشید تا بفهمید n8n به درد کارتان می‌خورد یا نه. کافی است بدانید چه کارهایی هر روز بین دو ابزار با دست منتقل می‌شوند.",
      sections: [
        s("how", "گردش‌کار در n8n چطور است؟",
          p("هر گردش‌کار زنجیره‌ای از گره‌هاست. گره اول منتظر رویداد می‌ماند و گره‌های بعدی داده را می‌خوانند، تغییر می‌دهند و به جای دیگری می‌فرستند."),
          steps("فرم سایت پر می‌شود.", "اطلاعات در CRM ثبت می‌شود.", "به مسئول فروش پیام می‌رود.", "اگر پیگیری ثبت نشود، فردا یادآوری فرستاده می‌شود."),
        ),
        s("compare", "n8n در برابر Zapier و Make",
          table("مقایسه‌ی کلی", ["ابزار", "نصب روی سرور خودتان", "مناسب برای"], [
            ["n8n", "دارد", "مسیرهای پیچیده و کنترل بر داده"],
            ["Zapier", "ندارد", "اتصال‌های ساده و سریع"],
            ["Make", "ندارد", "سناریوهای تصویری با منطق متوسط"],
          ]),
        ),
        s("before", "پیش از شروع بدانید",
          list(
            "نصب روی سرور خودتان یعنی به‌روزرسانی و پشتیبان‌گیری هم با شماست.",
            "هر مسیر باید برای خطا برنامه داشته باشد تا بی‌صدا از کار نیفتد.",
            "کلیدها و دسترسی‌ها باید امن نگه‌داری شوند.",
            "مستند کوتاهی بنویسید تا سیستم به یک نفر وابسته نماند.",
          ),
          note("نمونه‌ی واقعی", "سیستم فروش املاکی که ساخته‌ایم روی n8n کار می‌کند و جزئیاتش در صفحه‌ی نمونه‌کار آمده است."),
        ),
      ],
      faq: [
        q("آموزش n8n سخت است؟", "مسیرهای ساده را می‌شود در چند روز یاد گرفت. مدیریت خطا، امنیت و مسیرهای بزرگ تجربه می‌خواهد."),
        q("n8n رایگان است؟", "کد آن در دسترس است و نصب روی سرور خودتان برای استفاده‌ی داخلی معمولاً اشتراک ندارد؛ شرایط مجوز را پیش از استفاده بخوانید."),
        q("n8n بدون اینترنت خارجی کار می‌کند؟", "خود ابزار روی سرور داخلی اجرا می‌شود، ولی اتصال به سرویس‌های خارجی به دسترسی همان سرویس‌ها نیاز دارد."),
      ],
      closing: "یک کار تکراری بین دو ابزار را برایمان بنویسید تا بگوییم n8n برایش مناسب است یا نه.",
    },
    en: {
      metaTitle: "What is n8n? A plain guide for owners",
      metaDescription:
        "What n8n is and what it does: workflows in plain terms, uses in sales and support, how it compares with Zapier and Make, and what to know first.",
      h1: "**What is n8n**? A plain guide for business owners",
      answer:
        "n8n is a tool for building automated workflows that connect different apps: something happens in one and the next steps run in the others. It can be installed on your own server.",
      intro:
        "You do not need to be a developer to tell whether n8n suits you. Just list what gets copied by hand between two tools each day.",
      sections: [
        s("how", "What does a workflow look like?",
          p("A workflow is a chain of nodes. The first waits for an event and the rest read, change and send the data elsewhere."),
          steps("A website form is submitted.", "The details are saved in the CRM.", "The salesperson gets a message.", "If no follow-up is logged, a reminder goes out next day."),
        ),
        s("compare", "n8n, Zapier and Make",
          table("A broad comparison", ["Tool", "Self-hosting", "Good for"], [
            ["n8n", "Yes", "Complex paths and control over data"],
            ["Zapier", "No", "Quick, simple connections"],
            ["Make", "No", "Visual scenarios with moderate logic"],
          ]),
        ),
        s("before", "Know this before starting",
          list(
            "Self-hosting means updates and backups are yours too.",
            "Every path needs an error plan so it does not fail silently.",
            "Keys and access rights must be stored safely.",
            "Write a short document so the system does not depend on one person.",
          ),
          note("A real example", "The real-estate sales system we built runs on n8n; the case study has the details."),
        ),
      ],
      faq: [
        q("Is n8n hard to learn?", "Simple paths take a few days. Error handling, security and large flows take experience."),
        q("Is n8n free?", "Its source is available and self-hosting for internal use usually has no subscription; read the licence terms first."),
        q("Does n8n work without international internet?", "The tool runs on a local server, but connections to foreign services still need access to them."),
      ],
      closing: "Describe one repetitive job between two tools and we will tell you whether n8n fits it.",
    },
  },
);

/** Content plan rows 4, 7, 8, 9, 10 and 12, kept short. Only facts already on the site. */
const batch4 = { status: "published" as const, published: "2027-01-01", updated: "2027-01-01" };

planPosts.push(
  {
    ...batch4,
    slug: "real-estate-automation-case-study",
    author: "Iman Niknam|ایمان نیک‌نام",
    category: "ai",
    minutes: 3,
    keyword: "اتوماسیون املاک",
    links: [
      { href: "/work/ai-real-estate-os", en: "The case study", fa: "صفحه‌ی نمونه‌کار" },
      { href: "/services/ai-automation/n8n", en: "n8n automation service", fa: "خدمت اتوماسیون n8n" },
      { href: "/industries/real-estate", en: "Real estate", fa: "صنعت املاک" },
    ],
    fa: {
      metaTitle: "اتوماسیون املاک با ۱۲ گردش‌کار n8n",
      metaDescription:
        "اتوماسیون املاک در عمل: سیستمی با ۱۲ گردش‌کار n8n و یک CRM با ۷ جدول که برای kharazie.at ساختیم؛ از پیدا کردن سرمایه‌گذار تا پیگیری و سند.",
      h1: "**اتوماسیون املاک**: ۱۲ گردش‌کار n8n در یک سیستم فروش",
      answer:
        "اتوماسیون املاک یعنی پیدا کردن، پیگیری و سندسازی به‌جای دست، روی یک سیستم انجام شود. برای kharazie.at این کار را با ۱۲ گردش‌کار n8n و یک CRM ساختیم.",
      intro: "فروش پروژه به سرمایه‌گذار هر روز تکرار می‌شود: پیدا کردن، ارزیابی، نوشتن، پیگیری و آماده کردن سند.",
      sections: [
        s("built", "چه چیزی ساخته شد؟",
          list(
            "۱۲ گردش‌کار n8n، از مدیریت یک‌جای خطا تا گزارش روزانه.",
            "CRM با ۷ جدول در Baserow برای پروژه، مخاطب، کمپین، تعامل، وظیفه و سند.",
            "نوشتن پیام با کمک Claude و ارسال و دریافت با ایمیل.",
            "اسناد در Google Drive، همراه مستند پشتیبان‌گیری و امنیت.",
          ),
        ),
        s("lessons", "اگر شما هم می‌خواهید",
          steps("کل مسیر فروش را روی کاغذ بنویسید.", "داده را یک‌جا جمع کنید.", "اول خطا و گزارش را بسازید، بعد بقیه را."),
        ),
      ],
      faq: [
        q("برای آژانس املاک کوچک هم لازم است؟", "نه همه‌ی آن. از پرتکرارترین کار، معمولاً پیگیری، شروع کنید."),
        q("باید CRM فعلی را کنار بگذاریم؟", "نه لزوماً. اگر راه اتصال داشته باشد، اتوماسیون روی همان ساخته می‌شود."),
      ],
      closing: "مسیر فروشتان را برایمان بنویسید.",
    },
    en: {
      metaTitle: "Real estate automation with 12 n8n flows",
      metaDescription:
        "Real estate automation in practice: 12 n8n workflows and a 7-table CRM built for kharazie.at, from finding investors to follow-up and documents.",
      h1: "**Real estate automation**: 12 n8n workflows in one sales system",
      answer:
        "Real estate automation means prospecting, follow-up and paperwork run on a system instead of by hand. For kharazie.at we built it with 12 n8n workflows and a CRM.",
      intro: "Selling projects to investors repeats daily: find, qualify, write, follow up, prepare documents.",
      sections: [
        s("built", "What was built?",
          list(
            "12 n8n workflows, from central error handling to a daily digest.",
            "A 7-table Baserow CRM for projects, contacts, campaigns, interactions, tasks and documents.",
            "Claude-assisted messages sent and received by email.",
            "Documents in Google Drive, with backup and security notes.",
          ),
        ),
        s("lessons", "If you want the same",
          steps("Write the whole sales path on paper.", "Put the data in one place.", "Build error handling and reporting first."),
        ),
      ],
      faq: [
        q("Does a small agency need all this?", "Not all of it. Start with the job you repeat most, usually follow-up."),
        q("Must we replace our CRM?", "Not necessarily. If it can be connected, automation is built on top of it."),
      ],
      closing: "Describe your sales path to us.",
    },
  },
  {
    ...batch4,
    slug: "ai-chatbot-for-website",
    author: "Sina Razi|سینا راضی",
    category: "ai",
    minutes: 3,
    keyword: "چت بات هوش مصنوعی برای سایت",
    links: [
      { href: "/services/ai-automation/chatbot", en: "Chatbot service", fa: "خدمت چت‌بات" },
      { href: "/blog/what-is-an-ai-agent", en: "Agent or chatbot?", fa: "ایجنت یا چت‌بات؟" },
    ],
    fa: {
      metaTitle: "چت بات هوش مصنوعی برای سایت",
      metaDescription:
        "چت بات هوش مصنوعی برای سایت چه می‌کند، چه داده‌ای می‌خواهد و کجا باید گفت‌وگو را به آدم بسپارد. راهنمای کوتاه پیش از ساخت.",
      h1: "**چت بات هوش مصنوعی برای سایت**: هیچ پیامی بی‌جواب نماند",
      answer:
        "چت بات هوش مصنوعی برای سایت پرسش‌های تکراری را فوری جواب می‌دهد، شماره‌ی تماس می‌گیرد و موارد پیچیده را به همکار شما می‌سپارد.",
      intro: "ساخت چت بات خوب بیشتر به محتوای درست بستگی دارد تا به مدل.",
      sections: [
        s("jobs", "چه کارهایی را به آن بدهیم؟",
          list("ساعت کاری، قیمت‌گذاری و شرایط.", "گرفتن نام و راه تماس.", "راهنمایی به صفحه‌ی درست.", "ثبت درخواست در CRM."),
        ),
        s("ready", "پیش از ساخت",
          steps("۳۰ پرسش پرتکرار مشتریان را جمع کنید.", "جواب درست هر کدام را بنویسید.", "مشخص کنید کجا آدم وارد شود."),
        ),
      ],
      faq: [
        q("اگر جواب را نداند چه می‌کند؟", "باید بگوید نمی‌داند و گفت‌وگو را با راه تماس به شما بسپارد."),
        q("سایت را کند می‌کند؟", "اگر پس از بارگذاری صفحه اجرا شود، اثر کمی دارد."),
      ],
      closing: "پرسش‌های پرتکرارتان را بفرستید.",
    },
    en: {
      metaTitle: "An AI chatbot for your website",
      metaDescription:
        "What an AI chatbot for a website does, what content it needs and when it should hand the conversation to a person. A short guide before building.",
      h1: "**An AI chatbot for your website**: no message unanswered",
      answer:
        "A website chatbot answers repeat questions at once, collects contact details and passes hard cases to your team.",
      intro: "A good chatbot depends more on accurate content than on the model.",
      sections: [
        s("jobs", "What should it handle?",
          list("Hours, pricing rules and terms.", "Collecting a name and contact.", "Pointing to the right page.", "Logging requests in the CRM."),
        ),
        s("ready", "Before building",
          steps("Collect your 30 most common questions.", "Write the right answer to each.", "Decide where a person steps in."),
        ),
      ],
      faq: [
        q("What if it does not know?", "It should say so and pass the visitor to you with a way to get in touch."),
        q("Will it slow the site?", "Loaded after the page, the effect is small."),
      ],
      closing: "Send us your most common questions.",
    },
  },
  {
    ...batch4,
    slug: "website-redesign-without-losing-seo",
    author: "Amirhossein Bazdar|امیرحسین بازدار",
    category: "web",
    minutes: 3,
    keyword: "بازطراحی سایت",
    links: [
      { href: "/services/website-design/redesign", en: "Redesign service", fa: "خدمت بازطراحی" },
      { href: "/guides/migrate-wordpress-to-nextjs", en: "Leaving WordPress", fa: "انتقال از وردپرس" },
    ],
    fa: {
      metaTitle: "بازطراحی سایت بدون افت رتبه‌ی گوگل",
      metaDescription:
        "بازطراحی سایت کی لازم است و چطور رتبه‌ی گوگل حفظ می‌شود: نشانه‌های قدیمی بودن سایت و کارهای پیش و پس از انتشار.",
      h1: "**بازطراحی سایت**: کی لازم است و رتبه چطور حفظ می‌شود",
      answer:
        "بازطراحی سایت وقتی لازم است که روی موبایل بد کار کند، کند باشد یا مشتری نیاورد. برای حفظ رتبه، آدرس‌ها را نگه دارید یا ریدایرکت ۳۰۱ بگذارید.",
      intro: "ظاهر تازه نباید بازدیدی را که دارید از بین ببرد.",
      sections: [
        s("signs", "نشانه‌ها",
          list("خواندن روی موبایل سخت است.", "صفحه دیر باز می‌شود.", "تغییر یک متن به برنامه‌نویس نیاز دارد.", "بازدید هست ولی تماس نیست."),
        ),
        s("keep", "حفظ رتبه",
          steps("فهرست همه‌ی آدرس‌ها و پربازدیدها را بگیرید.", "برای آدرس‌های عوض‌شده ریدایرکت ۳۰۱ بنویسید.", "عنوان‌ها و متن‌های مهم را حذف نکنید.", "نقشه‌ی سایت تازه را در Search Console ثبت کنید."),
        ),
      ],
      faq: [
        q("افت موقت رتبه طبیعی است؟", "نوسان کوتاه ممکن است. افت ماندگار معمولاً از ریدایرکت یا محتوای حذف‌شده است."),
        q("همه‌ی صفحه‌ها را از نو بنویسیم؟", "نه. صفحه‌هایی که بازدید می‌آورند را با دقت نگه دارید."),
      ],
      closing: "آدرس سایتتان را بفرستید تا نگاهش کنیم.",
    },
    en: {
      metaTitle: "Redesign a website without losing rank",
      metaDescription:
        "When a website redesign is due and how to keep your Google rankings: the signs of an outdated site and what to do before and after launch.",
      h1: "**Website redesign**: when you need it and how to keep rank",
      answer:
        "Redesign when the site works badly on phones, loads slowly or brings no enquiries. To keep rank, keep addresses or set 301 redirects.",
      intro: "A new look should not cost you the traffic you have.",
      sections: [
        s("signs", "Signs",
          list("Hard to read on a phone.", "Slow to open.", "Changing text needs a developer.", "Visits but no enquiries."),
        ),
        s("keep", "Keeping rank",
          steps("List every address and the popular pages.", "Write 301 redirects for changed ones.", "Keep important titles and text.", "Submit the new sitemap in Search Console."),
        ),
      ],
      faq: [
        q("Is a temporary dip normal?", "Short swings can happen. A lasting drop usually comes from missing redirects or content."),
        q("Should every page be rewritten?", "No. Treat the pages that bring traffic with care."),
      ],
      closing: "Send us your address and we will look.",
    },
  },
  {
    ...batch4,
    slug: "sales-follow-up-automation",
    author: "Darya Banihashemi|دریا بنی‌هاشمی",
    category: "growth",
    minutes: 3,
    keyword: "اتوماسیون فروش",
    links: [
      { href: "/services/ai-automation/crm", en: "CRM automation", fa: "اتوماسیون CRM" },
      { href: "/guides/lead-follow-up-automation-n8n", en: "Follow-up with n8n", fa: "پیگیری با n8n" },
      { href: "/services/business-development", en: "Business development", fa: "توسعه‌ی کسب‌وکار" },
    ],
    fa: {
      metaTitle: "اتوماسیون فروش با هوش مصنوعی",
      metaDescription:
        "اتوماسیون فروش و پیگیری مشتری: چه چیزی خودکار شود، چه چیزی دست فروشنده بماند و یک برنامه‌ی ساده تا هیچ لیدی سرد نشود.",
      h1: "**اتوماسیون فروش**: پیگیری خودکار تا لید سرد نشود",
      answer:
        "اتوماسیون فروش یعنی ثبت لید، یادآوری و پیام پیگیری خودکار انجام شود و فروشنده وقتش را صرف گفت‌وگو کند.",
      intro: "بیشتر لیدها با «نه» از دست نمی‌روند؛ با فراموشی از دست می‌روند.",
      sections: [
        s("plan", "یک برنامه‌ی ساده",
          table("زمان‌بندی نمونه‌ی پیگیری", ["زمان", "کار"], [
            ["همان لحظه", "ثبت در CRM و پیام دریافت"],
            ["روز بعد", "یادآوری تماس به فروشنده"],
            ["روز سوم", "ارسال نمونه‌کار مرتبط"],
            ["هفته‌ی بعد", "پرسیدن تصمیم"],
          ]),
        ),
        s("human", "دست آدم بماند",
          list("قیمت و تخفیف.", "مذاکره و اعتراض.", "تصمیم درباره‌ی رها کردن لید."),
        ),
      ],
      faq: [
        q("پیام خودکار مشتری را آزار نمی‌دهد؟", "اگر کم، مرتبط و با امکان توقف باشد، نه."),
        q("بدون CRM می‌شود؟", "برای شروع یک جدول مشترک کافی است، ولی زود تنگ می‌شود."),
      ],
      closing: "بگویید لیدها از کجا می‌آیند.",
    },
    en: {
      metaTitle: "Sales automation that follows up",
      metaDescription:
        "Sales and follow-up automation: what to automate, what stays with the salesperson and a simple schedule so that no lead goes cold.",
      h1: "**Sales automation**: follow up before leads go cold",
      answer:
        "Sales automation records leads, sends reminders and follow-ups, so salespeople spend their time talking.",
      intro: "Most leads are not lost to a no; they are lost to forgetting.",
      sections: [
        s("plan", "A simple schedule",
          table("Sample follow-up timing", ["When", "Action"], [
            ["At once", "Save to CRM and confirm"],
            ["Next day", "Remind the salesperson to call"],
            ["Day three", "Send a relevant example"],
            ["Next week", "Ask for a decision"],
          ]),
        ),
        s("human", "Leave to people",
          list("Price and discounts.", "Negotiation and objections.", "Deciding to drop a lead."),
        ),
      ],
      faq: [
        q("Will automatic messages annoy people?", "Not if they are few, relevant and easy to stop."),
        q("Can we start without a CRM?", "A shared sheet works at first, but you outgrow it quickly."),
      ],
      closing: "Tell us where your leads come from.",
    },
  },
  {
    ...batch4,
    slug: "website-conversion-rate",
    author: "Amirhossein Bazdar|امیرحسین بازدار",
    category: "growth",
    minutes: 3,
    keyword: "نرخ تبدیل سایت",
    links: [
      { href: "/offers", en: "Free growth audit", fa: "بررسی رایگان رشد" },
      { href: "/services/website-design/landing-page", en: "Landing pages", fa: "طراحی لندینگ پیج" },
      { href: "/blog/mobile-site-speed", en: "Mobile speed", fa: "سرعت موبایل" },
    ],
    fa: {
      metaTitle: "نرخ تبدیل سایت: ۱۰ دلیل پایین بودن",
      metaDescription:
        "نرخ تبدیل سایت چیست و چرا بازدیدکننده مشتری نمی‌شود: ۱۰ دلیل رایج و راه اندازه‌گیری آن پیش از هر تغییر.",
      h1: "**نرخ تبدیل سایت**: ۱۰ دلیل که بازدیدکننده مشتری نمی‌شود",
      answer:
        "نرخ تبدیل سایت درصد بازدیدکنندگانی است که کار دلخواه شما را انجام می‌دهند، مثلاً تماس یا خرید. پیش از تغییر، آن را اندازه بگیرید.",
      intro: "بازدید بیشتر وقتی صفحه مشتری نمی‌سازد، فقط هزینه است.",
      sections: [
        s("reasons", "۱۰ دلیل رایج",
          steps(
            "معلوم نیست چه می‌فروشید.",
            "دکمه‌ی اقدام دیده نمی‌شود.",
            "صفحه کند است.",
            "روی موبایل به‌هم می‌ریزد.",
            "فرم طولانی است.",
            "نشانی از کار واقعی نیست.",
            "قیمت یا روند پنهان است.",
            "چند پیشنهاد هم‌زمان رقابت می‌کنند.",
            "راه تماس محدود است.",
            "کسی زود جواب نمی‌دهد.",
          ),
        ),
        s("measure", "اندازه‌گیری",
          p("رویداد ارسال فرم و کلیک تماس را در ابزار آمار ثبت کنید و هر بار فقط یک چیز را تغییر دهید."),
        ),
      ],
      faq: [
        q("نرخ تبدیل خوب چقدر است؟", "به صنعت و منبع بازدید بستگی دارد. با گذشته‌ی خودتان مقایسه کنید."),
        q("اول کدام را درست کنیم؟", "پیام صفحه و دکمه‌ی اصلی؛ ارزان‌ترین تغییرند."),
      ],
      closing: "یک بررسی رایگان رزرو کنید.",
    },
    en: {
      metaTitle: "Website conversion rate: 10 leaks",
      metaDescription:
        "What a website conversion rate is and why visitors do not become customers: ten common causes and how to measure before changing anything.",
      h1: "**Website conversion rate**: 10 reasons visitors do not buy",
      answer:
        "Conversion rate is the share of visitors who do what you want, such as enquiring or buying. Measure it before changing anything.",
      intro: "More traffic to a page that does not convert is only cost.",
      sections: [
        s("reasons", "Ten common causes",
          steps(
            "The offer is unclear.",
            "The main button is hard to see.",
            "The page is slow.",
            "It breaks on phones.",
            "The form is long.",
            "No proof of real work.",
            "Price or process is hidden.",
            "Several offers compete.",
            "Few ways to get in touch.",
            "Replies are late.",
          ),
        ),
        s("measure", "Measuring",
          p("Track form sends and contact clicks in your analytics, and change one thing at a time."),
        ),
      ],
      faq: [
        q("What is a good conversion rate?", "It depends on the industry and traffic source. Compare with your own past."),
        q("What should we fix first?", "The page message and main button; they are the cheapest changes."),
      ],
      closing: "Book a free audit.",
    },
  },
  {
    ...batch4,
    slug: "n8n-vs-zapier-vs-make",
    author: "Sina Razi|سینا راضی",
    category: "ai",
    minutes: 4,
    keyword: "n8n یا zapier",
    links: [
      { href: "/blog/what-is-n8n", en: "What is n8n?", fa: "n8n چیست؟" },
      { href: "/services/ai-automation/n8n", en: "n8n service", fa: "خدمت n8n" },
    ],
    fa: {
      metaTitle: "n8n یا Zapier یا Make؟ مقایسه",
      metaDescription:
        "n8n یا Zapier یا Make؟ مقایسه‌ی کوتاه نصب، هزینه، سختی یادگیری و دسترسی از ایران برای انتخاب ابزار اتوماسیون.",
      h1: "**n8n یا Zapier** یا Make؟ کدام مناسب شماست",
      answer:
        "n8n یا Zapier؟ برای کنترل داده و مسیرهای پیچیده n8n؛ برای چند اتصال ساده و بدون نگهداری Zapier؛ Make جایی میان این دو است.",
      intro: "ابزار را از روی کار انتخاب کنید، نه از روی شهرت.",
      sections: [
        s("choose", "انتخاب سریع",
          table("کدام ابزار برای چه وضعیتی", ["وضعیت شما", "پیشنهاد"], [
            ["کسی برای نگهداری سرور ندارید", "Zapier یا Make"],
            ["حجم اجرا زیاد است", "n8n روی سرور خودتان"],
            ["داده نباید بیرون برود", "n8n روی سرور خودتان"],
            ["سناریوی تصویری با منطق متوسط", "Make"],
          ]),
        ),
        s("iran", "نکته‌ی دسترسی",
          p("سرویس‌های ابری ممکن است حساب یا پرداخت از ایران را نپذیرند. پیش از ساخت، شرایط استفاده را بررسی کنید."),
        ),
      ],
      faq: [
        q("می‌شود بعداً ابزار را عوض کرد؟", "می‌شود، ولی مسیرها باید دوباره ساخته شوند. منطق کار را مستند کنید."),
        q("جایگزین رایگان Zapier چیست؟", "n8n روی سرور خودتان رایج‌ترین گزینه است."),
      ],
      closing: "مسیرتان را بگویید تا ابزار پیشنهاد دهیم.",
    },
    en: {
      metaTitle: "n8n vs Zapier vs Make",
      metaDescription:
        "n8n vs Zapier vs Make: a short comparison of hosting, cost, learning effort and data control to help you pick an automation tool.",
      h1: "**n8n vs Zapier** vs Make: which one suits you?",
      answer:
        "Pick n8n for data control and complex paths, Zapier for a few simple links with no upkeep, and Make for something in between.",
      intro: "Choose the tool by the job, not by fame.",
      sections: [
        s("choose", "Quick choice",
          table("Which tool for which situation", ["Your situation", "Suggestion"], [
            ["Nobody to run a server", "Zapier or Make"],
            ["Many runs", "Self-hosted n8n"],
            ["Data must stay in-house", "Self-hosted n8n"],
            ["Visual scenarios, moderate logic", "Make"],
          ]),
        ),
        s("iran", "Check access",
          p("Cloud services may refuse accounts or payments from some countries. Check the terms before building."),
        ),
      ],
      faq: [
        q("Can we switch tools later?", "Yes, but flows are rebuilt. Document the logic."),
        q("What is a free Zapier alternative?", "Self-hosted n8n is the common choice."),
      ],
      closing: "Describe your flow and we will suggest a tool.",
    },
  },
);
