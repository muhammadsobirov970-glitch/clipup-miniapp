# CLIPUP — Telegram Bot + Mini App (Starter)

Bu paket Telegram botini ishga tushiradigan kod va CLIPUP Mini App frontendini bir joyga jamlaydi.

## Nima ishlaydi?

- Telegram bot: `/start`, `/app`, `/help`, `/privacy`.
- `/start` xabarida **Open CLIPUP** tugmasi chiqadi.
- Bot chatining menyusida ham **Open CLIPUP** tugmasi paydo bo'ladi.
- Tugma Mini App'ni Telegram ichida ochadi.
- Mini App'da Home, Style Studio, Care Guide, Food Lens, Daily Routine va demo Asia Ranking mavjud.
- `GET /health` hosting uchun oddiy health-check beradi.

## Muhim: bu hali to'liq backend emas

Hozirgi XP va topshiriqlar shu qurilma/brauzerda saqlanadi. Reytingdagi profillar demo. AI tahlili, foydalanuvchilararo umumiy baza va haqiqiy foto-tahlil hali ulanmagan. Food Lens rasmni faqat preview qiladi va serverga yubormaydi.

## 1-qadam — BotFather'da bot yaratish

1. Telegram'da rasmiy [@BotFather](https://t.me/BotFather) bilan chat oching.
2. `/newbot` yuboring.
3. Bot nomini `CLIPUP` deb kiriting.
4. Username tanlang; Telegram talabi bo'yicha u `bot` bilan tugashi kerak. Masalan, band bo'lmagan boshqa variantni tanlang.
5. BotFather bergan tokenni xavfsiz joyda saqlang.

**Tokenni menga yoki boshqa odamga yubormang.** Uni faqat loyihani joylashtiradigan hosting xizmati yoki o'z kompyuteringizdagi `.env` fayliga kiriting. Token oshkor bo'lsa, BotFather orqali yangilang.

## 2-qadam — Mini App'ni HTTPS hostingga joylashtirish

Telegram Mini App ommaviy HTTPS manzilda ishlashi kerak. Ushbu papkani GitHub repository'ga yuklab, Node.js qo'llaydigan hostingga deploy qiling.

Hosting sozlamalari:

- Build command: `npm install`
- Start command: `npm start`
- Node.js: 20 yoki undan yangi
- Environment variable: `BOT_TOKEN` = BotFather tokeni
- Environment variable: `WEBAPP_URL` = deploy bo'lgandan keyingi ommaviy HTTPS manzil

Masalan, `WEBAPP_URL` `https://your-project.example` ko'rinishida bo'ladi. Bu misol URL emas — hosting bergan haqiqiy manzilni kiriting.

Agar hosting GitHub'dan deploy qilsa, repository ichida `package.json`, `bot.js` va `public/` papkasi bo'lishi kerak.

## 3-qadam — botni ochish

1. Hosting deploy muvaffaqiyatli tugaganini kuting.
2. Hosting URL'ida `/health` ochib, `{"ok":true,"app":"CLIPUP"}` javobini tekshiring.
3. Telegram'da yangi bot username'ini oching.
4. `/start` yuboring.
5. **Open CLIPUP** tugmasini bosing. Bot menyusida ham shu tugma bo'ladi.

## Mahalliy sinov

Telegram Mini App tugmasi ommaviy HTTPS URL talab qiladi. Oddiy `localhost` manzilini Telegram'da ochib bo'lmaydi. Frontendni faqat brauzerda ko'rish uchun `public/index.html` faylini ochish yoki terminalda `python -m http.server 8080` ishlatish mumkin. Botning Telegram ichida ishlashi uchun esa HTTPS hosting kerak.

## Xavfsizlik

- `.env` faylini GitHub'ga yuklamang; `.gitignore` ichida e'tiborga olingan.
- Bot tokenini hech qachon `public/app.js` yoki `public/index.html` ichiga yozmang.
- Telegram `initDataUnsafe` qiymatiga server autentifikatsiyasi sifatida ishonmang. Foydalanuvchi ma'lumotlarini backendda saqlashdan oldin Telegram `initData` imzosini serverda tekshirish kerak.
- Bu starter foydalanuvchi akkauntlarini serverda ro'yxatdan o'tkazmaydi.

Rasmiy Mini Apps qo'llanmasi: https://core.telegram.org/bots/webapps
Telegram bot yaratish: https://core.telegram.org/bots/features#botfather
grammY qo'llanmasi: https://grammy.dev/
