const fs = require('fs');
const path = require('path');

const servicesPath = path.join(__dirname, '../data/services.js');
let content = fs.readFileSync(servicesPath, 'utf8');

// We'll replace the services array with an enriched version
// This is tricky with regex, so we'll do literal replacements or systematic additions

const { services } = require('../data/services.js');

const enrichedServices = services.map(s => {
    const slug = s.slug.replace('-best-child-development-center-ahmedabad', '');

    return {
        ...s,
        // Ensure nameKey and shortDescKey exist
        nameKey: `service.${slug}.name`,
        shortDescKey: `service.${slug}.shortDesc`,
        // Add new keys
        descriptionKey: `service.${slug}.description`,
        benefitsKeys: s.benefits.map((_, i) => `service.${slug}.benefit.${i}`),
        steps: s.steps.map((step, i) => ({
            ...step,
            titleKey: `service.${slug}.step.${i}.title`,
            descKey: `service.${slug}.step.${i}.desc`
        })),
        faqs: s.faqs.map((faq, i) => ({
            ...faq,
            questionKey: `service.${slug}.faq.${i}.q`,
            answerKey: `service.${slug}.faq.${i}.a`
        }))
    };
});

const newContent = `export const services = ${JSON.stringify(enrichedServices, null, 4)};\n`;
fs.writeFileSync(servicesPath, newContent, 'utf8');
console.log("Services data enriched with keys!");
