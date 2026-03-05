const fs = require('fs');
const path = require('path');

// 1. Read services.js and faqs.js
const { services } = require('../data/services.js');
const { faqCategories } = require('../data/faqs.js');

const enJsonPath = path.join(__dirname, '../i18n/en.json');
let enDict = JSON.parse(fs.readFileSync(enJsonPath, 'utf-8'));

const hiJsonPath = path.join(__dirname, '../i18n/hi.json');
let hiDict = JSON.parse(fs.readFileSync(hiJsonPath, 'utf-8'));

// 2. Add keys for services
services.forEach(s => {
    const slug = s.slug.replace('-best-child-development-center-ahmedabad', '');
    const nameKey = `service.${slug}.name`;
    const descKey = `service.${slug}.shortDesc`;

    enDict[nameKey] = s.name;
    enDict[descKey] = s.shortDescription;

    // Auto-generate some basic Hindi for demonstration if it doesn't exist
    if (!hiDict[nameKey]) hiDict[nameKey] = s.name + " (हिंदी)";
    if (!hiDict[descKey]) hiDict[descKey] = s.shortDescription + " (अनुवादित)";
});

// 3. Add keys for FAQs
faqCategories.forEach((cat, cIdx) => {
    const catNameKey = `faq.cat.${cIdx}.name`;
    enDict[catNameKey] = cat.category;
    if (!hiDict[catNameKey]) hiDict[catNameKey] = cat.category + " (हिंदी)";

    cat.faqs.forEach((faq, fIdx) => {
        const qKey = `faq.c${cIdx}.q${fIdx}.q`;
        const aKey = `faq.c${cIdx}.q${fIdx}.a`;

        enDict[qKey] = faq.question;
        enDict[aKey] = faq.answer;

        if (!hiDict[qKey]) hiDict[qKey] = faq.question + " (सवाल)";
        if (!hiDict[aKey]) hiDict[aKey] = faq.answer + " (जवाब)";
    });
});

// Write back to en.json and hi.json
fs.writeFileSync(enJsonPath, JSON.stringify(enDict, null, 2));
fs.writeFileSync(hiJsonPath, JSON.stringify(hiDict, null, 2));

console.log("Dictionary updated with services and FAQs!");

// Now let's update data/services.js and data/faqs.js to include these keys
const servicesJsPath = path.join(__dirname, '../data/services.js');
let servicesContent = fs.readFileSync(servicesJsPath, 'utf-8');

services.forEach(s => {
    const slug = s.slug.replace('-best-child-development-center-ahmedabad', '');
    const nameStr = `name: "${s.name}",`;
    const newNameStr = `name: "${s.name}",\n        nameKey: "service.${slug}.name",`;
    if (!servicesContent.includes(`nameKey: "service.${slug}.name"`)) {
        servicesContent = servicesContent.replace(nameStr, newNameStr);
    }

    // Short description
    // Escape regex special chars if any
    const descStr = `shortDescription: "${s.shortDescription}",`;
    const newDescStr = `shortDescription: "${s.shortDescription}",\n        shortDescKey: "service.${slug}.shortDesc",`;
    if (!servicesContent.includes(`shortDescKey: "service.${slug}.shortDesc"`)) {
        servicesContent = servicesContent.replace(descStr, newDescStr);
    }
});
fs.writeFileSync(servicesJsPath, servicesContent);

const faqsJsPath = path.join(__dirname, '../data/faqs.js');
let faqsContent = fs.readFileSync(faqsJsPath, 'utf-8');

faqCategories.forEach((cat, cIdx) => {
    cat.faqs.forEach((faq, fIdx) => {
        const qStr = `question: "${faq.question.replace(/"/g, '\\"')}"`;
        const aStr = `answer: "${faq.answer.replace(/"/g, '\\"')}"`;

        const replaceRegex = new RegExp(`\\{\\s*question:\\s*"${faq.question.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&').replace(/"/g, '\\"')}",\\s*answer:\\s*"${faq.answer.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&').replace(/"/g, '\\"')}"\\s*\\}`, 'g');
        const replacement = `{ question: "${faq.question.replace(/"/g, '\\"')}", questionKey: "faq.c${cIdx}.q${fIdx}.q", answer: "${faq.answer.replace(/"/g, '\\"')}", answerKey: "faq.c${cIdx}.q${fIdx}.a" }`;
        faqsContent = faqsContent.replace(replaceRegex, replacement);
    });
});
fs.writeFileSync(faqsJsPath, faqsContent);

console.log("data files updated successfully!");
