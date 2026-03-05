const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'app', 'services');
const dirs = fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory());

for (const d of dirs) {
    const f = path.join(dir, d.name, 'page.js');
    if (fs.existsSync(f)) {
        let content = fs.readFileSync(f, 'utf8');
        if (!content.includes('generatePageMeta')) {
            content = content.replace(
                /export const metadata = {\s*title[^}]+};/g,
                `import { generatePageMeta } from "@/lib/seo";\n\nexport const metadata = generatePageMeta({\n  title: service?.metaTitle || "Child Development Services",\n  description: service?.metaDescription || "",\n  path: \`/services/\${service?.slug}\`\n});`
            );
            fs.writeFileSync(f, content);
            console.log('updated', f);
        }
    }
}
