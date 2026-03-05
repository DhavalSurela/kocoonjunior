const fs = require('fs');
const pages = [
    'our-faqs-on-best-child-development-center-ahmedabad/page.js',
    'contact-best-child-development-center-ahmedabad/page.js',
    'contact-shela-best-child-development-center-ahmedabad/page.js',
    'contact-sanand-best-child-development-center-ahmedabad/page.js',
    'students-best-child-development-center-ahmedabad/page.js',
    'feedback-best-child-development-center-ahmedabad/page.js',
    'our-blog-best-child-development-center-ahmedabad/page.js'
];
for (const p of pages) {
    const f = 'd:\\BHAVINSIRWEB\\final site\\app\\' + p;
    if (!fs.existsSync(f)) continue;
    let c = fs.readFileSync(f, 'utf8');
    if (c.includes('generatePageMeta')) continue;

    const regex = /export const metadata = {\s*title:\s*(["'][^"']+["']),\s*description:\s*(["'][^"']+["']),?\s*};/;
    const m = c.match(regex);

    if (m) {
        c = `import { generatePageMeta } from "@/lib/seo";\n` + c.replace(regex, `export const metadata = generatePageMeta({\n  title: ${m[1]},\n  description: ${m[2]},\n  path: "/${p.replace('/page.js', '')}"\n});`);
        fs.writeFileSync(f, c);
        console.log('updated', f);
    } else {
        console.log('failed', f);
    }
}
