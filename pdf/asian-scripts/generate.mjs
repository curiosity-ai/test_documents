#!/usr/bin/env node
// Regenerates the PDFs and their expected text in this folder; see README.md.
//
//   npm install --no-save playwright @fontsource/noto-sans{,-jp,-kr,-sc,-thai,-lao}
//   npx playwright install chromium
//   node generate.mjs [folder that holds node_modules]
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const modules = resolve(process.argv[2] ?? here);
const require = createRequire(join(modules, 'x.js'));
const { chromium } = require('playwright');

const REPEAT = 8;

// title, then sections: heading, paragraphs
const TEXTS = {
  zh: ['noto-sans-sc', 'Noto Sans SC', '中文文件', [
    ['引言', [
      '本文件用于检查中文内容是否能够被正确读取。中文在词语之间不使用空格，因此一行文字可以在任何位置换行，这会影响程序对单词数量的判断。',
      '我们尝试了多种方法来解决这个问题，并在本报告中详细总结了结果，今后还将继续改进。']],
    ['结论', ['正确处理换行和段落合并，对于读取中文文件来说非常重要，感谢各位的支持与配合。']]]],
  ja: ['noto-sans-jp', 'Noto Sans JP', '日本語の文書', [
    ['はじめに', [
      'この文書は、日本語の文章が正しく読み取られるかどうかを確かめるために作られました。日本語では単語の間に空白を入れないため、行の終わりで文章がどこでも折り返されます。',
      'コンピューターシステムのインターフェースやデータベースのアーキテクチャーについては、カタカナのことばがたくさんつかわれています。']],
    ['まとめ', ['以上のように、行の折り返しと段落の結合を正しく扱うことが、日本語の文書を読み取るうえで大切です。これからも改善を続けていきます。']]]],
  'ja-kana': ['noto-sans-jp', 'Noto Sans JP', 'ひらがなのぶんしょう', [
    ['はじめに', [
      'わたしたちはこのことをよくしらないままつかいつづけてきました。そのためときどきおもいがけないところでもんだいがおこることがあります。だからいつもきをつけていなければなりません。',
      'こどもたちはまいにちこうえんであそんでいます。あめがふるひはいえのなかでほんをよんだり、えをかいたりしてすごします。']],
    ['おわりに', ['これからもたのしくまなんでいきましょう。みなさんのごきょうりょくをこころからおねがいいたします。']]]],
  ko: ['noto-sans-kr', 'Noto Sans KR', '한국어 문서', [
    ['머리말', [
      '이 문서는 한국어 문장이 올바르게 읽히는지 확인하기 위해 만들어졌습니다. 한국어는 단어 사이에 띄어쓰기를 하지만 줄이 바뀔 때 단어 중간에서 끊어지는 경우가 많습니다.',
      '우리는 이러한 문제를 해결하기 위해 여러 가지 방법을 시험해 보았고 그 결과를 이 보고서에 자세히 정리하였습니다. 앞으로도 꾸준히 개선해 나갈 계획입니다.']],
    ['맺음말', ['위에서 살펴본 바와 같이 줄바꿈과 문단의 결합을 올바르게 처리하는 것이 중요합니다. 여러분의 많은 관심과 협조를 부탁드립니다.']]]],
  th: ['noto-sans-thai', 'Noto Sans Thai', 'เอกสารภาษาไทย', [
    ['บทนำ', [
      'เอกสารฉบับนี้จัดทำขึ้นเพื่อตรวจสอบว่าข้อความภาษาไทยถูกอ่านอย่างถูกต้องหรือไม่ ภาษาไทยไม่เว้นวรรคระหว่างคำ ดังนั้นข้อความจึงถูกตัดขึ้นบรรทัดใหม่ได้หลายตำแหน่ง',
      'เราได้ทดลองวิธีการต่างๆเพื่อแก้ไขปัญหานี้ และได้สรุปผลไว้ในรายงานฉบับนี้อย่างละเอียด เราจะพัฒนาต่อไปอย่างต่อเนื่องเพื่อให้ผลลัพธ์ดียิ่งขึ้น']],
    ['สรุป', ['จากที่กล่าวมาข้างต้น การจัดการการขึ้นบรรทัดใหม่และการรวมย่อหน้าให้ถูกต้องเป็นสิ่งสำคัญมากสำหรับการอ่านเอกสารภาษาไทย ขอขอบคุณทุกท่านที่ให้ความร่วมมือ']]]],
  lo: ['noto-sans-lao', 'Noto Sans Lao', 'ເອກະສານພາສາລາວ', [
    ['ບົດນຳ', [
      'ເອກະສານສະບັບນີ້ຖືກສ້າງຂຶ້ນເພື່ອກວດສອບວ່າຂໍ້ຄວາມພາສາລາວຖືກອ່ານຢ່າງຖືກຕ້ອງຫຼືບໍ່ ພາສາລາວບໍ່ໄດ້ຍະຫວ່າງລະຫວ່າງຄຳສັບ ດັ່ງນັ້ນຂໍ້ຄວາມຈຶ່ງຖືກຕັດຂຶ້ນແຖວໃໝ່ໄດ້ຫຼາຍບ່ອນ',
      'ພວກເຮົາໄດ້ທົດລອງຫຼາຍວິທີເພື່ອແກ້ໄຂບັນຫານີ້ ແລະໄດ້ສະຫຼຸບຜົນໄວ້ໃນບົດລາຍງານສະບັບນີ້ຢ່າງລະອຽດ']],
    ['ສະຫຼຸບ', ['ການຈັດການການຂຶ້ນແຖວໃໝ່ແລະການລວມຫຍໍ້ໜ້າໃຫ້ຖືກຕ້ອງເປັນສິ່ງສຳຄັນຫຼາຍ ສຳລັບການອ່ານເອກະສານພາສາລາວ']]]],
  vi: ['noto-sans', 'Noto Sans', 'Tài liệu tiếng Việt', [
    ['Giới thiệu', [
      'Tài liệu này được tạo ra để kiểm tra xem văn bản tiếng Việt có được đọc đúng hay không. Tiếng Việt có khoảng trắng giữa các âm tiết nên việc ngắt dòng không gây khó khăn.',
      'Chúng tôi đã thử nhiều cách khác nhau để giải quyết vấn đề này và đã tóm tắt kết quả trong báo cáo.']],
    ['Kết luận', ['Xử lý đúng việc ngắt dòng và ghép đoạn văn là điều quan trọng khi đọc tài liệu.']]]],
};

const browser = await chromium.launch();
for (const [name, [font, family, title, sections]] of Object.entries(TEXTS)) {
  const long = sections.map(([heading, paragraphs]) => [heading, Array(REPEAT).fill(paragraphs).flat()]);
  const css = [400, 700].map(weight => pathToFileURL(join(modules, 'node_modules/@fontsource', font, `${weight}.css`)).href);
  for (const [suffix, width] of [['', 330], ['-narrow', 170]]) {
    const page = await browser.newPage();
    // A page on disk may load the fonts; one set from a string may not.
    await page.goto(css[0]);
    await page.setContent(`<html lang="${name.slice(0, 2)}"><head>${css.map(href => `<link rel="stylesheet" href="${href}">`).join('')}
      <style>body{font:12pt '${family}';width:${width}px;line-height:1.5;margin:0}h1{font-size:22pt}h2{font-size:16pt}</style></head>
      <body><h1>${title}</h1>${long.map(([heading, paragraphs]) => `<h2>${heading}</h2>${paragraphs.map(p => `<p>${p}</p>`).join('')}`).join('')}</body></html>`,
      { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: join(here, `${name}${suffix}.pdf`), format: 'A4', margin: { top: '20mm', bottom: '20mm', left: '20mm' }, tagged: suffix === '' });
    await page.close();
  }
  writeFileSync(join(here, `${name}.txt`), [title, ...long.flatMap(([heading, paragraphs]) => [heading, ...paragraphs])].join('\n') + '\n');
}
await browser.close();
