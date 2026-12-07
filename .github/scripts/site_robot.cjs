// Робот проверки кабинета franmer-shop.ru/users под кодом «Для Клода».
// Только смотрит: входит, ищет клиента, открывает экраны и снимает их. Ничего не отправляет и не меняет.
// Код берётся из переменной CODE (секрет репозитория) и нигде не печатается.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = process.argv[2] || '/tmp/out';
const CODE = process.env.CODE || '';
const CLIENT = process.env.CLIENT || 'Иванов';
const EMP = process.env.EMP || 'Березинцев';
const BASE = 'https://franmer-shop.ru/users/';
fs.mkdirSync(OUT, { recursive: true });
const log = [];
const note = (s) => { log.push(s); };

const VIEWS = [
  { name: 'tel', opts: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
  { name: 'pk', opts: { viewport: { width: 1440, height: 900 } } },
];

async function run(view, browser) {
  // Вход в отдельном окне без видео: код набирается в открытое поле, поэтому его не снимаем.
  const lctx = await browser.newContext({ ...view.opts, locale: 'ru-RU', timezoneId: 'Europe/Moscow' });
  const lp = await lctx.newPage();
  await lp.goto(BASE + '?r=' + Date.now(), { waitUntil: 'domcontentloaded' });
  await lp.locator('#pcode').fill(CODE);
  await lp.locator('#pf button.go').click();
  try {
    await lp.getByText('Здравствуй', { exact: false }).first().waitFor({ timeout: 40000 });
  } catch (e) {
    note(view.name + ' ВХОД НЕ ПРОШЁЛ: ' + ((await lp.locator('#perr').innerText().catch(() => '')) || 'нет приветствия'));
    await lctx.close();
    return;
  }
  const state = await lctx.storageState();
  await lctx.close();
  note(view.name + ' вход прошёл');

  // Дальше всё пишется на видео: нажатия, раскрытия, движение.
  const vdir = path.join(OUT, 'v-' + view.name);
  const ctx = await browser.newContext({ ...view.opts, locale: 'ru-RU', timezoneId: 'Europe/Moscow', storageState: state,
    recordVideo: { dir: vdir, size: view.opts.viewport } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
  page.on('pageerror', (e) => errs.push('ошибка скрипта: ' + String(e.message || e).slice(0, 300)));
  let n = 0;
  const shot = async (title) => {
    n++;
    const f = path.join(OUT, view.name + '-' + String(n).padStart(2, '0') + '-' + title + '.png');
    await page.waitForTimeout(600);
    await page.screenshot({ path: f, fullPage: true });
    note(view.name + ' ' + path.basename(f));
  };
  const status = async () => {
    const t = await page.locator('.tnote, .err, p.shno').allInnerTexts().catch(() => []);
    return t.map((x) => x.trim()).filter(Boolean).join(' | ').slice(0, 300);
  };
  const gone = (txt, ms = 30000) => page.waitForFunction((t) => !document.body.innerText.includes(t), txt, { timeout: ms }).catch(() => {});
  const step = async (name, fn) => {
    try { await fn(); } catch (e) { note(view.name + ' НЕ ВЫШЛО: ' + name + ' — ' + String(e.message || e).split('\n')[0].slice(0, 200)); }
  };
  await page.goto(BASE + '?r=' + Date.now(), { waitUntil: 'domcontentloaded' });
  await page.getByText('Здравствуй', { exact: false }).first().waitFor({ timeout: 40000 }).catch(() => note(view.name + ' после входа нет приветствия'));
  await shot('glavnaya');

  // Поиск клиента и карточка, отгрузочные, накладная, аналоги
  const search = async () => {
    const q = page.getByRole('searchbox').first();
    await q.fill('');
    await q.fill(CLIENT);
    await q.press('Enter');
    await page.getByText('Найдено', { exact: false }).first().waitFor({ timeout: 30000 }).catch(() => {});
    await gone('Ищу…');
  };
  const back = async (times) => {
    for (let i = 0; i < times; i++) {
      const b = page.getByRole('button', { name: 'Назад' }).first();
      if (await b.isVisible().catch(() => false)) { await b.click(); await page.waitForTimeout(500); }
    }
  };
  let cardShot = false, found = false;
  await step('поиск клиента', async () => {
    await search();
    await shot('poisk');
    const total = Math.min(await page.locator('button').filter({ hasText: 'Спецификация' }).count(), 8);
    for (let i = 0; i < total && !found; i++) {
      if (i > 0) await search();
      await page.locator('button').filter({ hasText: 'Спецификация' }).nth(i).click();
      await page.getByRole('button', { name: 'Отгрузочные документы' }).waitFor({ timeout: 15000 });
      if (!cardShot) { await shot('kartochka'); cardShot = true; }
      await page.getByRole('button', { name: 'Отгрузочные документы' }).click();
      await page.waitForFunction(() => /Накладные:|Нет связи|нет|не найден/i.test((document.querySelector('#fkc') || document.body).innerText), null, { timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(800);
      if (await page.locator('button.sht').count()) {
        found = true;
        note(view.name + ' отгрузочные есть у результата №' + (i + 1));
        await shot('otgruzochnye');
        await page.locator('button.sht').first().click();
        await shot('nakladnaya');
        const an = page.locator('.sha').first();
        if (await an.count()) { await an.click().catch(() => {}); await shot('analogi'); }
        else note(view.name + ' в первой накладной нет строки «Есть аналоги»');
      } else {
        note(view.name + ' результат №' + (i + 1) + ': отгрузочных нет (' + (await status()) + ')');
        if (i === 0) await shot('otgruzochnye-pusto');
      }
      await back(2);
    }
  });

  // Витрина через «Новый заказ» у клиента (в корзину ничего не кладём)
  await step('витрина', async () => {
    await search();
    await page.locator('button').filter({ hasText: 'Спецификация' }).first().click();
    await page.getByRole('button', { name: 'Новый заказ' }).click();
    await page.waitForTimeout(2500);
    await shot('vitrina');
  });

  // Нижнее меню
  const nav = (name) => page.getByRole('navigation').getByRole('button', { name: new RegExp(name) }).first();
  await step('заказы', async () => {
    await page.goto(BASE + '?r=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await page.getByText('Здравствуй', { exact: false }).first().waitFor({ timeout: 30000 }).catch(() => {});
    await nav('Заказы').click();
    await gone('Загружаю заказы…');
    await shot('zakazy');
    const o = page.locator('button').filter({ hasText: '₽' }).first();
    if (await o.count()) { await o.click(); await page.waitForTimeout(1200); await shot('zakaz'); }
  });
  await step('выезды', async () => {
    await page.goto(BASE + '?r=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await page.getByText('Здравствуй', { exact: false }).first().waitFor({ timeout: 30000 }).catch(() => {});
    await nav('Выезды').click();
    await page.waitForTimeout(1500);
    const sel = page.getByRole('combobox', { name: 'Чьи выезды показать' });
    if (await sel.count()) {
      const opt = await sel.locator('option').filter({ hasText: EMP }).first().getAttribute('value').catch(() => null);
      const lab = await sel.locator('option').filter({ hasText: EMP }).first().innerText().catch(() => '');
      if (lab) await sel.selectOption(opt !== null ? opt : { label: lab });
      await gone('Загружаю задачи…');
      await gone('Загружаю выезды');
    }
    await shot('vyezdy');
    const s = await status();
    if (s) note(view.name + ' выезды: ' + s);
  });
  await step('задания', async () => {
    await nav('Задания').click();
    await page.waitForTimeout(2000);
    await shot('zadaniya');
  });

  // Экран менеджера
  await step('экран менеджера', async () => {
    await page.goto(BASE + '?r=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Экран менеджера' }).click({ timeout: 30000 });
    await page.waitForURL(/mgr\.html/, { timeout: 20000 });
    await gone('Загружаю…', 60000);
    await page.waitForTimeout(3000);
    await shot('ekran-menedzhera');
    const t = await page.locator('#status').innerText().catch(() => '');
    if (t) note(view.name + ' экран менеджера: ' + t.trim().slice(0, 300));
  });

  if (errs.length) note(view.name + ' ошибки в консоли (' + errs.length + '): ' + [...new Set(errs)].slice(0, 8).join(' || '));
  const vid = page.video();
  await ctx.close();
  if (vid) {
    try { fs.renameSync(await vid.path(), path.join(OUT, view.name + '-video.webm')); fs.rmSync(vdir, { recursive: true, force: true }); note(view.name + ' видео: ' + view.name + '-video.webm'); }
    catch (e) { note(view.name + ' видео не сохранилось'); }
  }
}

(async () => {
  if (!CODE) {
    note('НЕТ СЕКРЕТА CLAUDE_CODE: код «Для Клода» не добавлен в настройки репозитория.');
    fs.writeFileSync(path.join(OUT, 'otchet.txt'), log.join('\n') + '\n');
    process.exit(2);
  }
  const browser = await chromium.launch({ slowMo: 250 });   // медленнее, чтобы на видео было видно движение
  for (const v of VIEWS) {
    try { await run(v, browser); } catch (e) { note(v.name + ' сбой: ' + String(e.message || e).split('\n')[0].slice(0, 200)); }
  }
  await browser.close();
  const all = log.join('\n').split(CODE).join('***');
  fs.writeFileSync(path.join(OUT, 'otchet.txt'), all + '\n');
})();
