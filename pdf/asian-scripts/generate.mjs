#!/usr/bin/env node
// Regenerates the PDFs and their expected text in this folder; see README.md.
//
//   npm install --no-save playwright @fontsource/noto-sans{,-jp,-kr,-sc,-thai,-lao,-khmer,-myanmar}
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

// Chromium paints what a tall Burmese line lacks room for on two pages, so these pages end before it comes to that.
const PARAGRAPHS_PER_PAGE = { my: 6, 'my-narrow': 3 };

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
  km: ['noto-sans-khmer', 'Noto Sans Khmer', 'ឯកសារភាសាខ្មែរ', [
    ['សេចក្តីផ្តើម', [
      'ឯកសារនេះត្រូវបានបង្កើតឡើងដើម្បីពិនិត្យមើលថាអត្ថបទភាសាខ្មែរត្រូវបានអានត្រឹមត្រូវឬអត់។ ភាសាខ្មែរមិនដកឃ្លារវាងពាក្យទេ ដូច្នេះអត្ថបទអាចចុះបន្ទាត់នៅកន្លែងជាច្រើន។',
      'យើងបានសាកល្បងវិធីជាច្រើនដើម្បីដោះស្រាយបញ្ហានេះ ហើយបានសង្ខេបលទ្ធផលនៅក្នុងរបាយការណ៍នេះ']],
    ['សេចក្តីសន្និដ្ឋាន', [
      'ការគ្រប់គ្រងការចុះបន្ទាត់ និងការបញ្ចូលកថាខណ្ឌឱ្យបានត្រឹមត្រូវមានសារៈសំខាន់ណាស់សម្រាប់ការអានឯកសារភាសាខ្មែរ។']]]],
  my: ['noto-sans-myanmar', 'Noto Sans Myanmar', 'မြန်မာဘာသာစာရွက်စာတမ်း', [
    ['နိဒါန်း', [
      'ဤစာရွက်စာတမ်းကို မြန်မာစာသားများ မှန်ကန်စွာ ဖတ်နိုင်ခြင်းရှိမရှိ စစ်ဆေးရန် ပြုလုပ်ထားပါသည်။ မြန်မာဘာသာတွင် စကားလုံးများကြား နေရာလွတ်မထားသောကြောင့် စာကြောင်းကို နေရာများစွာတွင် ခွဲနိုင်ပါသည်။',
      'ကျွန်ုပ်တို့သည် ဤပြဿနာကိုဖြေရှင်းရန် နည်းလမ်းများစွာကို စမ်းသပ်ခဲ့ပြီး ရလဒ်များကို ဤအစီရင်ခံစာတွင် အကျဉ်းချုပ်ဖော်ပြထားပါသည်။']],
    ['နိဂုံး', [
      'စာကြောင်းခွဲခြင်းနှင့် စာပိုဒ်ပေါင်းခြင်းကို မှန်ကန်စွာလုပ်ဆောင်ခြင်းသည် မြန်မာစာဖတ်ရာတွင် အရေးကြီးပါသည်။']]]],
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
    const every = PARAGRAPHS_PER_PAGE[name + suffix];
    const breaks = every ? `p.last{break-after:page}` : '';
    let count = 0;
    const paragraph = p => `<p${every && ++count % every === 0 ? ' class="last"' : ''}>${p}</p>`;
    const page = await browser.newPage();
    // A page on disk may load the fonts; one set from a string may not.
    await page.goto(css[0]);
    await page.setContent(`<html lang="${name.slice(0, 2)}"><head>${css.map(href => `<link rel="stylesheet" href="${href}">`).join('')}
      <style>body{font:12pt '${family}';width:${width}px;line-height:1.5;margin:0}${breaks}h1{font-size:22pt}h2{font-size:16pt}</style></head>
      <body><h1>${title}</h1>${long.map(([heading, paragraphs]) => `<h2>${heading}</h2>${paragraphs.map(paragraph).join('')}`).join('')}</body></html>`,
      { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: join(here, `${name}${suffix}.pdf`), format: 'A4', margin: { top: '20mm', bottom: '20mm', left: '20mm' }, tagged: suffix === '' });
    await page.close();
  }
  writeFileSync(join(here, `${name}.txt`), [title, ...long.flatMap(([heading, paragraphs]) => [heading, ...paragraphs])].join('\n') + '\n');
}
await browser.close();

// Vertical Japanese as page-layout programs write it: a font with the Identity-V encoding, one string to a column.
{
  const [, , title, sections] = TEXTS.ja;
  const lines = [title, ...sections.flatMap(([heading, paragraphs]) => [heading, ...Array(REPEAT / 2).fill(paragraphs).flat()])];
  const headings = new Set(sections.map(([heading]) => heading));
  const hex = text => [...text].map(c => c.codePointAt(0).toString(16).padStart(4, '0')).join('');
  for (const [name, height] of [['ja-vertical', 480], ['ja-vertical-narrow', 240]]) {
    const pages = [''];
    let x = 540;
    for (const line of lines) {
      const size = line === title ? 22 : headings.has(line) ? 16 : 12;
      const perColumn = Math.floor(height / size);
      x -= size > 12 ? size * 0.8 : 8;
      for (let at = 0; at < line.length; at += perColumn) {
        if (x < 70) { pages.push(''); x = 540; }
        pages[pages.length - 1] += `BT /F${size > 12 ? 2 : 1} ${size} Tf 1 0 0 1 ${x.toFixed(1)} 760 Tm <${hex(line.slice(at, at + perColumn))}> Tj ET\n`;
        x -= size * 1.6;
      }
    }
    writeFileSync(join(here, `${name}.pdf`), verticalPdf(pages, [...new Set(lines.join(''))].sort().map(hex)), 'latin1');
  }
  writeFileSync(join(here, 'ja-vertical.txt'), lines.join('\n') + '\n');
}

function verticalPdf(pages, codes) {
  const stream = data => `<</Length ${data.length}>>stream\n${data}\nendstream`;
  const blocks = [];
  for (let i = 0; i < codes.length; i += 100) {
    const block = codes.slice(i, i + 100);
    blocks.push(`${block.length} beginbfchar\n${block.map(c => `<${c}> <${c}>`).join('\n')}\nendbfchar`);
  }
  const toUnicode = `/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /X def\n/CMapType 2 def\n`
    + `1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${blocks.join('\n')}\nendcmap\nend\nend`;
  const font = (name, descendant) => `<</Type/Font/Subtype/Type0/BaseFont/${name}/Encoding/Identity-V/DescendantFonts[${descendant} 0 R]/ToUnicode 7 0 R>>`;
  const cidFont = name => `<</Type/Font/Subtype/CIDFontType2/BaseFont/${name}/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/DW 1000/DW2[880 -1000]/FontDescriptor 8 0 R>>`;
  const objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    `<</Type/Pages/Kids[${pages.map((_, i) => `${9 + 2 * i} 0 R`).join(' ')}]/Count ${pages.length}>>`,
    font('MS-Mincho', 5), font('MS-Mincho,Bold', 6), cidFont('MS-Mincho'), cidFont('MS-Mincho,Bold'), stream(toUnicode),
    '<</Type/FontDescriptor/FontName/MS-Mincho/Flags 4/FontBBox[0 -120 1000 880]/ItalicAngle 0/Ascent 880/Descent -120/CapHeight 700/StemV 80>>',
    ...pages.flatMap((content, i) => [
      `<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${10 + 2 * i} 0 R>>`,
      stream(content)]),
  ];
  let file = '%PDF-1.5\n';
  const offsets = objects.map((body, i) => { const at = file.length; file += `${i + 1} 0 obj${body}\nendobj\n`; return at; });
  const xref = file.length;
  return `${file}xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map(at => `${String(at).padStart(10, '0')} 00000 n \n`).join('')}`
    + `trailer<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF\n`;
}
