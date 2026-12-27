'use strict';

require('dotenv').config();

const path = require('node:path');
const express = require('express');
const { Bot, InlineKeyboard } = require('grammy');

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBAPP_URL = process.env.WEBAPP_URL;
const PORT = Number(process.env.PORT || 3000);

if (!BOT_TOKEN) {
  console.error('BOT_TOKEN topilmadi. .env faylini yarating va tokenni o\'sha yerga kiriting.');
  process.exit(1);
}

if (!WEBAPP_URL) {
  console.error('WEBAPP_URL topilmadi. Mini App uchun ommaviy HTTPS manzil kerak.');
  process.exit(1);
}

let parsedAppUrl;
try {
  parsedAppUrl = new URL(WEBAPP_URL);
} catch {
  console.error('WEBAPP_URL to\'g\'ri URL emas. Masalan: https://your-site.example');
  process.exit(1);
}
if (parsedAppUrl.protocol !== 'https:') {
  console.error('Telegram Mini App ommaviy HTTPS manzilda joylashtirilishi kerak.');
  process.exit(1);
}

const app = express();
app.disable('x-powered-by');
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));
app.get('/health', (_req, res) => res.status(200).json({ ok: true, app: 'CLIPUP' }));
app.listen(PORT, '0.0.0.0', () => {
  console.log(`CLIPUP web server listening on port ${PORT}`);
});

const bot = new Bot(BOT_TOKEN);
const openAppKeyboard = new InlineKeyboard().webApp('🚀 Open CLIPUP', WEBAPP_URL);

const welcomeText = [
  '✨ Welcome to CLIPUP!',
  '',
  'Your space for style inspiration, personal-care learning, food education and healthy routines.',
  '',
  'Press the button below to open the CLIPUP Mini App.'
].join('\n');

bot.command('start', async (ctx) => {
  await ctx.reply(welcomeText, { reply_markup: openAppKeyboard });
});

bot.command('app', async (ctx) => {
  await ctx.reply('Open CLIPUP here:', { reply_markup: openAppKeyboard });
});

bot.command('help', async (ctx) => {
  await ctx.reply(
    'CLIPUP commands:\n/start — welcome message and app button\n/app — open the Mini App\n/help — show this help'
  );
});

bot.command('privacy', async (ctx) => {
  await ctx.reply(
    'Privacy note: this starter demo stores progress in the current browser/device only. Food photos are previewed locally and are not uploaded. Do not add sensitive photos or personal information to a demo app.'
  );
});

bot.catch((err) => {
  console.error('Telegram bot error:', err.error);
});

async function startBot() {
  try {
    await bot.api.setMyCommands([
      { command: 'start', description: 'Start CLIPUP' },
      { command: 'app', description: 'Open CLIPUP' },
      { command: 'help', description: 'How to use CLIPUP' },
      { command: 'privacy', description: 'Privacy information' }
    ]);

    // Adds an app-launch button to the bot chat menu for users.
    await bot.api.setChatMenuButton({
      menu_button: {
        type: 'web_app',
        text: 'Open CLIPUP',
        web_app: { url: WEBAPP_URL }
      }
    });

    await bot.start({
      onStart: (botInfo) => console.log(`Bot @${botInfo.username} is running.`)
    });
  } catch (error) {
    console.error('Bot could not start:', error);
    process.exitCode = 1;
  }
}

process.once('SIGINT', () => bot.stop());
process.once('SIGTERM', () => bot.stop());
startBot();
