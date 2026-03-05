const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, '../i18n/en.json');
const hiPath = path.join(__dirname, '../i18n/hi.json');

// We need the data to generate keys
const { services } = require('../data/services.js');
const { faqCategories } = require('../data/faqs.js');
const { testimonials } = require('../data/testimonials.js');
const { successStories } = require('../data/stories.js');
const { blogPosts, blogCategories } = require('../data/blog.js');

const baselineEN = {
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.services": "Services",
    "nav.students": "Our Students",
    "nav.feedback": "Feedback",
    "nav.blog": "Our Blog",
    "nav.faq": "FAQs",
    "nav.branches": "Branches",
    "nav.cta": "Book Free Consultation",
    "hero.title": "Expert Child Development Services in Ahmedabad",
    "hero.subtitle": "Speech Therapy, ABA Therapy, and comprehensive child development support. Trusted by 2000+ parents across 3 centers to help children reach their full potential.",
    "hero.cta": "Book Free Consultation",
    "stats.parents": "Parents Benefited",
    "stats.centers": "Centers in Ahmedabad",
    "stats.rating": "Star Google Rating",
    "home.early.title": "Why Early Intervention Matters",
    "home.early.desc": "The first 5 years of life are critical for brain development. Early identification and targeted therapy can significantly improve your child's communication, learning, and social skills for a lifetime.",
    "home.about.badge": "Nurturing Growth, Fostering Independence",
    "home.about.title": "Welcome to Kocoon Junior",
    "home.about.p1": "At Kocoon Junior, we believe every child has unique potential waiting to be unlocked. We are Ahmedabad's leading child development center, dedicated to providing evidence-based therapies in a warm, supportive, and playful environment.",
    "home.about.p2": "Our multidisciplinary team of certified speech therapists, behavior analysts, and special educators works closely with parents to create a holistic developmental path tailored specifically for your child.",
    "home.about.cta": "Discover Our Story",
    "home.services.title": "Our Specialized Therapies",
    "home.services.subtitle": "Comprehensive care tailored to your child's unique developmental needs, delivered by certified experts.",
    "home.services.cta": "View All 12 Services",
    "home.testimonials.title": "Stories of Progress",
    "home.testimonials.subtitle": "Read what over 2,000 parents have to say about their child's journey at Kocoon Junior.",
    "home.branches.title": "3 Convenient Locations in Ahmedabad",
    "home.branches.subtitle": "Find exceptional care close to home. State-of-the-art facilities designed for pediatric therapy.",
    "home.why.title": "Why Choose Kocoon Junior?",
    "home.why.subtitle": "We combine expertise, compassion, and proven methods to help every child thrive.",
    "home.why.reason1.title": "Experienced & Certified Team",
    "home.why.reason1.desc": "Our team of therapists brings 10+ years of expertise in child development, ensuring the highest quality care for your child.",
    "home.why.reason2.title": "Evidence-Based Therapies",
    "home.why.reason2.desc": "We use scientifically proven methods including ABA, speech therapy, and occupational therapy tailored to each child's needs.",
    "home.why.reason3.title": "Personalized Treatment Plans",
    "home.why.reason3.desc": "Every child is unique. We create customized therapy plans based on thorough assessments and individual goals.",
    "home.why.reason4.title": "Parent Counseling & Support",
    "home.why.reason4.desc": "We believe parents are key partners. We provide guidance, resources, and support throughout your child's journey.",
    "home.why.reason5.title": "3 Convenient Locations",
    "home.why.reason5.desc": "Visit us at South Bopal, Shela, or Sanand — all conveniently located in Ahmedabad for easy access.",
    "home.why.reason6.title": "5.0 Star Google Rating",
    "home.why.reason6.desc": "Rated 5 stars by 2000+ parents on Google. Our commitment to excellence speaks through our results.",
    "cta.banner.title": "Ready to Support Your Child's Journey?",
    "cta.banner.subtitle": "Take the first step towards unlocking their full potential. Our experts are here to guide you.",
    "cta.banner.btn1": "Schedule Consultation",
    "cta.banner.btn2": "Call Us Now",
    "footer.quickLinks": "Quick Links",
    "footer.services": "Therapies",
    "footer.contact": "Contact Us",
    "footer.copyright": "© 2024 Kocoon Junior. All rights reserved.",
    "about.hero.title": "About Kocoon Junior",
    "about.hero.subtitle": "Ahmedabad's most trusted child development center, dedicated to helping every child unlock their unique potential.",
    "about.story.title": "Our Story",
    "about.story.subtitle": "Founded with a vision to provide world-class, accessible, and compassionate developmental care for children.",
    "about.story.p1": "Kocoon Junior started with a simple but powerful belief: that every child, regardless of their developmental challenges, deserves the opportunity to thrive, learn, and lead a fulfilling life.",
    "about.story.p2": "Over the past decade, we have grown into a comprehensive network of three state-of-the-art centers across Ahmedabad (South Bopal, Shela, and Sanand). Our growth has been fueled by the trust of over 2,000 parents whose children's lives have been transformed through our therapies.",
    "about.story.p3": "We are not just a therapy center; we are a partner in your child's developmental journey.",
    "about.mission.title": "Our Mission",
    "about.mission.desc": "To empower every child to reach their full developmental potential through evidence-based therapies, while providing unwavering support and guidance to their families.",
    "about.vision.title": "Our Vision",
    "about.vision.desc": "To be India's most trusted and innovative pediatric therapy network, setting the gold standard for holistic child development and early intervention.",
    "about.stats.experience": "Years of Experience",
    "about.stats.children": "Children Helped",
    "about.stats.centers": "Centers in Ahmedabad",
    "about.stats.professionals": "Professionals",
    "about.approach.title": "Our Proven Approach",
    "about.approach.subtitle": "A systematic, child-centered methodology that guarantees measurable progress and holistic growth.",
    "about.expertise.title": "A Multidisciplinary Team of Experts",
    "about.expertise.desc": "Our strength lies in our collaborative team of over 50 certified professionals who work together to address every facet of your child's development under one roof.",
    "about.cta.title": "Start Your Child's Journey Today",
    "about.cta.subtitle": "Don't wait. Early intervention is the key to unlocking your child's full potential.",
    "about.expertise.ot": "Occupational Therapy",
    "about.expertise.counseling": "Psychological Counseling",
    "about.expertise.intervention": "Early Childhood Intervention",
    "about.expertise.behavior": "Behavioral Modification",
    "about.approach.step1.title": "Comprehensive Assessment",
    "about.approach.step1.desc": "We begin with a thorough evaluation of your child's developmental needs using standardized tools and clinical observation.",
    "about.approach.step2.title": "Individualized Plan",
    "about.approach.step2.desc": "Based on the assessment, our multidisciplinary team creates a customized, goal-oriented therapy plan.",
    "about.approach.step3.title": "Evidence-Based Therapy",
    "about.approach.step3.desc": "We deliver engaging, play-based therapies using scientifically proven methods like ABA and specialized speech therapy.",
    "about.approach.step4.title": "Continuous Review",
    "about.approach.step4.desc": "We track progress rigorously, adjust the plan as your child grows, and continuously educate and support parents.",
    "blog.hero.title": "Our Blog & Resources",
    "blog.hero.subtitle": "Expert insights, practical tips, and comprehensive guides for parents navigating their child's developmental journey.",
    "blog.readArticle": "Read Article",
    "blog.minRead": "min read",
    "blog.loadMore": "Load More Articles",
    "blog.cta.title": "Stay Informed on Child Development",
    "blog.cta.subtitle": "Subscribe to our newsletter or schedule a consultation for personalized advice.",
    "common.consultExpert": "Consult an Expert",
    "common.viewAll": "View All",
    "common.inAhmedabad": "in Ahmedabad",
    "common.our": "Our",
    "common.process": "Process",
    "common.faqs": "Common Questions",
    "common.learnMore": "Learn More",
    "common.viewAllServices": "View All Services",
    "common.takeFirstStep": "Take the First Step in",
    "service.understanding": "Understanding",
    "service.keyBenefits": "Key Benefits",
    "service.process.subtitle": "A structured, child-centered approach designed to yield measurable progress.",
    "service.faqs.subtitle": "Answers to what parents frequently ask about",
    "service.relatedServices": "Related Services",
    "service.related.subtitle": "Explore other therapies that often complement",
    "service.cta.subtitle": "Give your child the expert support they deserve. Schedule a free consultation with our specialists today.",
    "students.hero.title": "Our Students & Success Stories",
    "students.hero.subtitle": "Real stories of resilience, growth, and transformation. See how early intervention changes lives.",
    "students.stories.title": "Journeys of Transformation",
    "students.stories.subtitle": "Every child has a unique path. Here are a few anonymized stories from our Kocoon Junior family.",
    "students.cta.title": "Your Child Can Be Our Next Success Story",
    "students.cta.subtitle": "The journey to overcoming developmental challenges begins with a single step. We are here to walk it alongside you.",
    "common.age": "Age",
    "common.challenge": "Challenge",
    "common.duration": "Duration",
    "common.bookConsultation": "Book a Free Consultation",
    "stats.successRate": "Success Rate",
    "stats.experts": "Expert Therapists",
    "stats.yearsImpact": "Years Impact",
    "feedback.hero.title": "What Parents Say About Us",
    "feedback.hero.subtitle": "Don't just take our word for it. Read the experiences of families who have trusted us with their child's development.",
    "feedback.stats.rating": "5.0 Average Rating",
    "feedback.stats.basedOn": "Based on 500+ Google Reviews across 3 centers.",
    "feedback.list.title": "Heartwarming Stories",
    "feedback.list.subtitle": "Real feedback from real parents across our Ahmedabad centers.",
    "feedback.form.title": "Share Your Experience",
    "feedback.form.subtitle": "Your feedback helps us improve and helps other parents make informed decisions for their children.",
    "feedback.form.nameLabel": "Your Name",
    "feedback.form.ratingLabel": "Your Rating",
    "feedback.form.messageLabel": "Your Feedback",
    "feedback.form.placeholderName": "e.g. Priya Shah",
    "feedback.form.placeholderMessage": "Tell us about your child's journey at Kocoon Junior...",
    "feedback.form.submit": "Submit Feedback",
    "feedback.form.submitting": "Submitting...",
    "feedback.form.success": "Thank you for sharing your experience! Your feedback helps us grow.",
    "feedback.form.error": "Something went wrong. Please try again.",
    "feedback.form.required": "Please fill in all required fields.",
    "faq.hero.title": "Frequently Asked Questions",
    "faq.hero.subtitle": "Find answers to common questions about our therapies, assessments, and the consultation process.",
    "faq.section.title": "How Can We Help You?",
    "faq.section.subtitle": "Browse by category to find the information you need.",
    "faq.cta.title": "Still Have Questions?",
    "faq.cta.subtitle": "Our team is here to help. Reach out to schedule a free consultation with our experts.",
    "branch.bopal.name": "South Bopal",
    "branch.bopal.address": "Near South Bopal BRTS, South Bopal, Ahmedabad, Gujarat 380058",
    "branch.shela.name": "Shela",
    "branch.shela.address": "Near Shela Circle, Shela, Ahmedabad, Gujarat 380058",
    "branch.sanand.name": "Sanand",
    "branch.sanand.address": "Near Sanand Circle, Sanand, Ahmedabad, Gujarat 382110",
    "branch.hero.subtitle.prefix": "Expert child development services accessible at our dedicated center in",
    "branch.visit.title.prefix": "Visit Us in",
    "branch.location.label": "Our Location",
    "branch.call.label": "Call Us",
    "branch.hours.label": "Working Hours",
    "branch.other.title": "Looking for another location?",
    "branch.other.subtitle": "We have multiple centers across Ahmedabad to serve you better.",
    "branch.viewLocation": "View Location",
    "branch.center": "Center",
    "common.hours": "Mon – Sat, 9:00 AM – 7:00 PM"
};

const baselineHI = {
    "nav.home": "होम",
    "nav.about": "हमारे बारे में",
    "nav.services": "सेवाएं",
    "nav.students": "हमारे छात्र",
    "nav.feedback": "प्रतिक्रिया",
    "nav.blog": "हमारा ब्लॉग",
    "nav.faq": "अक्सर पूछे जाने वाले प्रश्न",
    "nav.branches": "शाखाएं",
    "nav.cta": "मुफ्त परामर्श बुक करें",
    "hero.title": "अहमदाबाद में विशेषज्ञ बाल विकास सेवाएं",
    "hero.subtitle": "स्पीच थेरेपी, ए.बी.ए. थेरेपी और व्यापक बाल विकास सहायता। बच्चों को उनकी पूरी क्षमता तक पहुँचने में मदद करने के लिए 3 केंद्रों में 2000+ माता-पिता द्वारा विश्वसनीय।",
    "hero.cta": "मुफ्त परामर्श बुक करें",
    "stats.parents": "लाभान्वित माता-पिता",
    "stats.centers": "अहमदाबाद में केंद्र",
    "stats.rating": "स्टार गूगल रेटिंग",
    "home.early.title": "प्रारंभिक हस्तक्षेप क्यों महत्वपूर्ण है",
    "home.early.desc": "जीवन के पहले 5 वर्ष मस्तिष्क के विकास के लिए महत्वपूर्ण होते हैं। प्रारंभिक पहचान और लक्षित थेरेपी जीवन भर के लिए आपके बच्चे के संचार, सीखने और सामाजिक कौशल में काफी सुधार कर सकती है।",
    "home.about.badge": "विकास को पोषण देना, स्वतंत्रता को बढ़ावा देना",
    "home.about.title": "कोकून जूनियर में आपका स्वागत है",
    "home.about.p1": "कोकून जूनियर में, हम मानते हैं कि हर बच्चे में एक अद्वितीय क्षमता है जिसे अनलॉक करने की प्रतीक्षा है। हम अहमदाबाद के प्रमुख बाल विकास केंद्र हैं, जो गर्म, सहायक और चंचल वातावरण में साक्ष्य-आधारित उपचार प्रदान करने के लिए समर्पित हैं।",
    "home.about.p2": "हमारी बहु-विषयक टीम आपके बच्चे के लिए एक समग्र विकासात्मक मार्ग तैयार करने के लिए माता-पिता के साथ निकटता से काम करती है।",
    "home.about.cta": "हमारी कहानी जानें",
    "home.services.title": "हमारी विशेष उपचार पद्धतियाँ",
    "home.services.subtitle": "आपके बच्चे की अनूठी विकासात्मक जरूरतों के अनुरूप व्यापक देखभाल, प्रमाणित विशेषज्ञों द्वारा प्रदान की गई।",
    "home.services.cta": "सभी 12 सेवाएं देखें",
    "home.testimonials.title": "प्रगति की कहानियाँ",
    "home.testimonials.subtitle": "पढ़ें कि 2,000 से अधिक माता-पिता कोकून जूनियर में अपने बच्चे की यात्रा के बारे में क्या कहते हैं।",
    "home.branches.title": "अहमदाबाद में 3 सुविधाजनक स्थान",
    "home.branches.subtitle": "घर के करीब असाधारण देखभाल पाएं। बाल चिकित्सा उपचार के लिए डिज़ाइन की गई अत्याधुनिक सुविधाएं।",
    "home.why.title": "कोकून जूनियर क्यों चुनें?",
    "home.why.subtitle": "हम हर बच्चे को फलने-फूलने में मदद करने के लिए विशेषज्ञता, करुणा और सिद्ध तरीकों को जोड़ते हैं।",
    "home.why.reason1.title": "अनुभवी और प्रमाणित टीम",
    "home.why.reason1.desc": "हमारी थेरेपिस्ट टीम 10+ वर्षों की विशेषज्ञता लाती है, जो आपके बच्चे के लिए उच्चतम गुणवत्ता वाली देखभाल सुनिश्चित करती है।",
    "home.why.reason2.title": "साक्ष्य-आधारित उपचार पद्धतियां",
    "home.why.reason2.desc": "हम प्रत्येक बच्चे की जरूरतों के अनुरूप एबीए, स्पीच थेरेपी और ऑक्यूपेशनल थेरेपी सहित वैज्ञानिक रूप से सिद्ध तरीकों का उपयोग करते हैं।",
    "home.why.reason3.title": "व्यक्तिगत उपचार योजनाएं",
    "home.why.reason3.desc": "प्रत्येक बच्चा अद्वितीय है। हम गहन मूल्यांकन और व्यक्तिगत लक्ष्यों के आधार पर अनुकूलित थेरेपी योजनाएं बनाते हैं।",
    "home.why.reason4.title": "माता-पिता परामर्श और सहायता",
    "home.why.reason4.desc": "हम मानते हैं कि माता-पिता प्रमुख भागीदार हैं। हम आपके बच्चे की पूरी यात्रा के दौरान मार्गदर्शन, संसाधन और सहायता प्रदान करते हैं।",
    "home.why.reason5.title": "3 सुविधाजनक स्थान",
    "home.why.reason5.desc": "अहमदाबाद में आसान पहुंच के लिए सुविधाजनक रूप से स्थित साउथ बोपल, शेला या साणंद में हमसे मिलें।",
    "home.why.reason6.title": "5.0 स्टार गूगल रेटिंग",
    "home.why.reason6.desc": "गूगल पर 2000+ माता-पिता द्वारा 5 स्टार रेटेड। उत्कृष्टता के प्रति हमारी प्रतिबद्धता हमारे परिणामों के माध्यम से प्रदर्शित होती है।",
    "cta.banner.title": "अपने बच्चे की यात्रा का समर्थन करने के लिए तैयार हैं?",
    "cta.banner.subtitle": "उनकी पूरी क्षमता को अनलॉक करने की दिशा में पहला कदम उठाएं। हमारे विशेषज्ञ आपका मार्गदर्शन करने के लिए तैयार हैं।",
    "cta.banner.btn1": "परामर्श निर्धारित करें",
    "cta.banner.btn2": "अभी कॉल करें",
    "footer.quickLinks": "त्वरित लिंक",
    "footer.services": "उपचार पद्धतियाँ",
    "footer.contact": "संपर्क करें",
    "footer.copyright": "© 2024 कोकून जूनियर। सर्वाधिकार सुरक्षित।",
    "about.hero.title": "कोकून जूनियर के बारे में",
    "about.hero.subtitle": "अहमदाबाद का सबसे भरोसेमंद बाल विकास केंद्र, जो हर बच्चे को उनकी अनूठी क्षमता को खोलने में मदद करने के लिए समर्पित है।",
    "about.story.title": "हमारी कहानी",
    "about.story.subtitle": "बच्चों के लिए विश्व स्तरीय, सुलभ और दयालु विकासात्मक देखभाल प्रदान करने के विजन के साथ स्थापित।",
    "about.story.p1": "कोकून जूनियर की शुरुआत एक सरल लेकिन शक्तिशाली विश्वास के साथ हुई थी: कि हर बच्चा, उनकी विकासात्मक चुनौतियों के बावजूद, फलने-फूलने, सीखने और एक संतोषजनक जीवन जीने के अवसर का हकदार है।",
    "about.story.p2": "पिछले एक दशक में, हम अहमदाबाद में तीन अत्याधुनिक केंद्रों (साउथ बोपल, शेला और साणंद) के व्यापक नेटवर्क के रूप में विकसित हुए हैं। हमारी वृद्धि को 2,000 से अधिक माता-पिता के विश्वास से बल मिला है जिनके बच्चों का जीवन हमारे उपचारों के माध्यम से बदल गया है।",
    "about.story.p3": "हम केवल एक थेरेपी केंद्र नहीं हैं; हम आपके बच्चे की विकासात्मक यात्रा में एक भागीदार हैं।",
    "about.mission.title": "हमारा मिशन",
    "about.mission.desc": "साक्ष्य-आधारित उपचारों के माध्यम से हर बच्चे को उनकी पूर्ण विकासात्मक क्षमता तक पहुँचाने के लिए सशक्त बनाना, जबकि उनके परिवारों को अटूट समर्थन और मार्गदर्शन प्रदान करना।",
    "about.vision.title": "हमारा विजन",
    "about.vision.desc": "भारत का सबसे भरोसेमंद और अभिनव बाल चिकित्सा थेरेपी नेटवर्क बनना, समग्र बाल विकास और प्रारंभिक हस्तक्षेप के लिए स्वर्ण मानक स्थापित करना।",
    "about.stats.experience": "वर्षों का अनुभव",
    "about.stats.children": "बच्चों की मदद की",
    "about.stats.centers": "अहमदाबाद में केंद्र",
    "about.stats.professionals": "पेशेवर",
    "about.approach.title": "हमारा प्रमाणिक दृष्टिकोण",
    "about.approach.subtitle": "एक व्यवस्थित, बाल-केंद्रित पद्धति जो मापने योग्य प्रगति और समग्र विकास की गारंटी देती है।",
    "about.expertise.title": "विशेषज्ञों की एक बहु-विषयक टीम",
    "about.expertise.desc": "हमारी ताकत 50 से अधिक प्रमाणित पेशेवरों की हमारी सहयोगी टीम में निहित है जो एक ही छत के नीचे आपके बच्चे के विकास के हर पहलू को संबोधित करने के लिए मिलकर काम करते हैं।",
    "about.cta.title": "आज ही अपने बच्चे की यात्रा शुरू करें",
    "about.cta.subtitle": "इंतजार न करें। प्रारंभिक हस्तक्षेप आपके बच्चे की पूरी क्षमता को अनलॉक करने की कुंजी है।",
    "common.age": "उम्र",
    "common.challenge": "चुनौती",
    "common.duration": "अवधि",
    "common.inAhmedabad": "अहमदाबाद में",
    "common.our": "हमारी",
    "common.process": "प्रक्रिया",
    "common.faqs": "सामान्य प्रश्न",
    "common.learnMore": "अधिक जानें",
    "common.viewAllServices": "सभी सेवाएं देखें",
    "common.takeFirstStep": "में पहला कदम उठाएं",
    "service.understanding": "को समझना",
    "service.keyBenefits": "मुख्य लाभ",
    "service.process.subtitle": "एक व्यवस्थित, बाल-केंद्रित दृष्टिकोण जो मापने योग्य प्रगति के लिए डिज़ाइन किया गया है।",
    "service.faqs.subtitle": "माता-पिता अक्सर इनके बारे में पूछते हैं",
    "service.relatedServices": "संबंधित सेवाएं",
    "service.related.subtitle": "अन्य उपचारों का पता लगाएं जो अक्सर पूरक होते हैं",
    "service.cta.subtitle": "अपने बच्चे को वह विशेषज्ञ सहायता दें जिसके वे हकदार हैं। आज ही हमारे विशेषज्ञों के साथ मुफ्त परामर्श निर्धारित करें।",
    "students.hero.title": "हमारे छात्र और सफलता की कहानियाँ",
    "students.hero.subtitle": "लचीलेपन, विकास और परिवर्तन की वास्तविक कहानियाँ। देखें कि कैसे प्रारंभिक हस्तक्षेप जीवन बदलता है।",
    "students.stories.title": "परिवर्तन की यात्राएँ",
    "students.stories.subtitle": "हर बच्चे का एक अनूठा रास्ता होता है। यहाँ हमारे कोकून जूनियर परिवार की कुछ अनाम कहानियाँ हैं।",
    "students.cta.title": "आपका बच्चा हमारी अगली सफलता की कहानी हो सकता है",
    "students.cta.subtitle": "विकासात्मक चुनौतियों पर काबू पाने की यात्रा एक ही कदम से शुरू होती है। हम आपके साथ चलने के लिए यहाँ हैं।",
    "common.bookConsultation": "मुफ्त परामर्श बुक करें",
    "stats.successRate": "सफलता दर",
    "stats.experts": "विशेषज्ञ थेरेपी",
    "stats.yearsImpact": "वर्षों का प्रभाव",
    "feedback.hero.title": "माता-पिता हमारे बारे में क्या कहते हैं",
    "feedback.hero.subtitle": "सिर्फ हमारी बात न मानें। उन परिवारों के अनुभव पढ़ें जिन्होंने अपने बच्चे के विकास के लिए हम पर भरोसा किया है।",
    "feedback.stats.rating": "5.0 औसत रेटिंग",
    "feedback.stats.basedOn": "3 केंद्रों पर 500+ Google समीक्षाओं के आधार पर।",
    "feedback.list.title": "दिल को छू लेने वाली कहानियाँ",
    "feedback.list.subtitle": "अहमदाबाद केंद्रों के माता-पिता से वास्तविक प्रतिक्रिया।",
    "feedback.form.title": "अपना अनुभव साझा करें",
    "feedback.form.subtitle": "आपकी प्रतिक्रिया हमें सुधारने में मदद करती है और अन्य माता-पिता को उनके बच्चों के लिए सूचित निर्णय लेने में मदद करती है।",
    "feedback.form.nameLabel": "आपका नाम",
    "feedback.form.ratingLabel": "आपकी रेटिंग",
    "feedback.form.messageLabel": "आपकी प्रतिक्रिया",
    "feedback.form.placeholderName": "जैसे: प्रिया शाह",
    "feedback.form.placeholderMessage": "कोकून जूनियर में अपने बच्चे की यात्रा के बारे में हमें बताएं...",
    "feedback.form.submit": "प्रतिक्रिया भेजें",
    "feedback.form.submitting": "भेज रहे हैं...",
    "feedback.form.success": "अपना अनुभव साझा करने के लिए धन्यवाद! आपकी प्रतिक्रिया हमें बढ़ने में मदद करती है।",
    "feedback.form.error": "कुछ गलत हो गया। कृपया फिर से प्रयास करें।",
    "feedback.form.required": "कृपया सभी आवश्यक फ़ील्ड भरें।",
    "faq.hero.title": "अक्सर पूछे जाने वाले प्रश्न",
    "faq.hero.subtitle": "हमारी उपचार पद्धतियों, मूल्यांकन और परामर्श प्रक्रिया के बारे में सामान्य प्रश्नों के उत्तर पाएँ।",
    "faq.section.title": "हम आपकी कैसे मदद कर सकते हैं?",
    "faq.section.subtitle": "अपनी जरूरत की जानकारी खोजने के लिए श्रेणी के अनुसार ब्राउज़ करें।",
    "faq.cta.title": "अभी भी प्रश्न हैं?",
    "faq.cta.subtitle": "हमारी टीम आपकी मदद के लिए यहाँ है। हमारे विशेषज्ञों के साथ मुफ्त परामर्श निर्धारित करने के लिए संपर्क करें।",
    "branch.bopal.name": "साउथ बोपल",
    "branch.bopal.address": "साउथ बोपल बीआरटीएस के पास, साउथ बोपल, अहमदाबाद, गुजरात 380058",
    "branch.shela.name": "शेला",
    "branch.shela.address": "शेला सर्कल के पास, शेला, अहमदाबाद, गुजरात 380058",
    "branch.sanand.name": "साणंद",
    "branch.sanand.address": "साणंद सर्कल के पास, साणंद, अहमदाबाद, गुजरात 382110",
    "branch.hero.subtitle.prefix": "हमारे समर्पित केंद्र में सुलभ विशेषज्ञ बाल विकास सेवाएं",
    "branch.visit.title.prefix": "हमसे मिलें",
    "branch.location.label": "हमारा स्थान",
    "branch.call.label": "हमें कॉल करें",
    "branch.hours.label": "काम के घंटे",
    "branch.other.title": "किसी अन्य स्थान की तलाश है?",
    "branch.other.subtitle": "अहमदाबाद में हमारे पास आपकी बेहतर सेवा के लिए कई केंद्र हैं।",
    "branch.viewLocation": "स्थान देखें",
    "branch.center": "केंद्र",
    "common.hours": "सोमवार - शनिवार, सुबह 9:00 - शाम 7:00 बजे",

    // Specific service name translations
    "service.best-speech-therapy-center-ahmedabad.name": "स्पीच थेरेपी",
    "service.best-aba-therapy-center-ahmedabad.name": "एबीए थेरेपी",
    "service.best-autism-center-ahmedabad.name": "ऑटिज्म सहायता",
    "service.best-hyperactive-child-center-ahmedabad.name": "अतिसक्रिय बच्चा (Hyperactive)",
    "service.best-delayed-development-center-ahmedabad.name": "विकासात्मक देरी",
    "service.best-seating-problem-center-ahmedabad.name": "बैठने की समस्या",
    "service.best-daily-learning-activity-center-ahmedabad.name": "दैनिक सीखने की गतिविधि",
    "service.best-attention-disorder-center-ahmedabad.name": "एकाग्रता विकार (ADHD)",
    "service.best-inferiority-complex-center-ahmedabad.name": "हीन भावना (Inferiority Complex)",
    "service.best-special-education-center-ahmedabad.name": "विशेष शिक्षा",
    "service.best-fine-motor-skills-center-ahmedabad.name": "सूक्ष्म मोटर कौशल",
    "service.best-eye-coordination-center-ahmedabad.name": "नेत्र समन्वय",

    // Blog common
    "blog.hero.title": "हमारा ब्लॉग और संसाधन",
    "blog.hero.subtitle": "अपने बच्चे की विकासात्मक यात्रा को नेविगेट करने वाले माता-पिता के लिए विशेषज्ञ अंतर्दृष्टि, व्यावहारिक सुझाव और व्यापक मार्गदर्शिकाएँ।",
    "blog.readArticle": "लेख पढ़ें",
    "blog.minRead": "मिनट पढ़ाई",
    "blog.loadMore": "और लेख लोड करें",
    "blog.cta.title": "बाल विकास के बारे में सूचित रहें",
    "blog.cta.subtitle": "व्यक्तिगत सलाह के लिए हमारे न्यूज़लेटर की सदस्यता लें या परामर्श निर्धारित करें।",
    "common.consultExpert": "विशेषज्ञ से परामर्श करें",
    "common.viewAll": "सभी देखें",

    // Category name translations
    "faq.cat.0.name": "सामान्य सवाल",
    "faq.cat.1.name": "उपचार पद्धतियां",
    "faq.cat.2.name": "मूल्यांकन प्रक्रिया",
    "faq.cat.3.name": "प्रवेश और शुल्क",

    // Expertise translations
    "about.expertise.ot": "ऑक्यूपेशनल थेरेपी (Occupational Therapy)",
    "about.expertise.counseling": "मनोवैज्ञानिक परामर्श",
    "about.expertise.intervention": "प्रारंभिक बचपन हस्तक्षेप",
    "about.expertise.behavior": "व्यवहार परिवर्तन",
    "about.approach.step1.title": "व्यापक मूल्यांकन",
    "about.approach.step1.desc": "हम आपके बच्चे के विकासात्मक आवश्यकताओं का गहन मूल्यांकन नैदानिक अवलोकन के साथ करते हैं।",
    "about.approach.step2.title": "व्यक्तिगत योजना",
    "about.approach.step2.desc": "मूल्यांकन के आधार पर, हमारी बहु-विषयक टीम एक अनुकूलित, लक्ष्य-उन्मुख उपचार योजना बनाती है।",
    "about.approach.step3.title": "साक्ष्य-आधारित उपचार",
    "about.approach.step3.desc": "हम एबीए और विशेष स्पीच थेरेपी जैसे वैज्ञानिक रूप से सिद्ध तरीकों का उपयोग करते हैं।",
    "about.approach.step4.title": "निरंतर समीक्षा",
    "about.approach.step4.desc": "हम प्रगति को ट्रैक करते हैं, योजना को समायोजित करते हैं और माता-पिता को निरंतर सहायता प्रदान करते।",

    // Success Stories translations
    "story.0.name": "ए. पटेल",
    "story.0.age": "4 साल",
    "story.0.challenge": "बोलने में देरी और सामाजिक चिंता",
    "story.0.duration": "8 महीने",
    "story.0.desc": "जब ए. पहली बार हमारे पास आया, तो वह बोल नहीं पाता था और आंखों के संपर्क (eye contact) से बचता था। गहन स्पीच थेरेपी और सामाजिक कौशल प्रशिक्षण के माध्यम से, वह अब पूरे वाक्यों में बात कर रहा है और अपनी कक्षा में सक्रिय रूप से भाग ले रहा है।",
    "story.1.name": "एम. शाह",
    "story.1.age": "6 साल",
    "story.1.challenge": "एडीएचडी (ADHD) और अतिसक्रियता",
    "story.1.duration": "1 साल",
    "story.1.desc": "एम. को कक्षा में स्थिर बैठने और काम पूरा करने में काफी संघर्ष करना पड़ता था। हमारी टीम से विशेष ऑक्यूपेशनल थेरेपी और व्यवहारिक सहायता के बाद, उनका ध्यान नाटकीय रूप से सुधरा है। वह अब स्वतंत्र रूप से कार्य पूरा कर सकते हैं।",
    "story.2.name": "आर. देसाई",
    "story.2.age": "3 साल",
    "story.2.challenge": "ऑटिज्म स्पेक्ट्रम (प्रारंभिक लक्षण)",
    "story.2.duration": "1.5 साल",
    "story.2.desc": "ऑटिज्म के शुरुआती लक्षणों के साथ पहचाने जाने पर, आर. के माता-पिता ने तुरंत मदद मांगी। हमारे प्रारंभिक हस्तक्षेप एबीए कार्यक्रम ने उन्हें महत्वपूर्ण संचार और खेल कौशल विकसित करने में मदद की। वह अब अपने भाई-बहनों के साथ खेलना शुरू करते हैं।",
    "story.3.name": "के. मेहता",
    "story.3.age": "7 साल",
    "story.3.challenge": "सूक्ष्म मोटर और डिसग्राफिया (Dysgraphia)",
    "story.3.duration": "6 महीने",
    "story.3.desc": "के. के लिए लिखना एक दर्दनाक काम था, जिससे स्कूल में भारी निराशा होती थी। हमारे ऑक्यूपेशनल थेरेपिस्टों ने हाथ मजबूत करने, पकड़ सुधारने और विजुअल-मोटर एकीकरण पर काम किया। आज, के. बिना थके खूबसूरती से लिखते हैं।",
    "story.4.name": "एस. जोशी",
    "story.4.age": "5 साल",
    "story.4.challenge": "सेंसरी प्रोसेसिंग डिसऑर्डर",
    "story.4.duration": "10 महीने",
    "story.4.desc": "तेज आवाज और कुछ खास बनावट (textures) की वजह से एस. को बहुत परेशानी होती थी। सावधानीपूर्वक तैयार की गई संवेदी डाइट और ऑक्यूपेशनल थेरेपी के माध्यम से, एस. ने आत्म-नियमन तकनीक सीखी है। परिवार ने हाल ही में अपनी पहली तनाव-मुक्त छुट्टियाँ मनाईं।",
    "story.5.name": "वी. दवे",
    "story.5.age": "8 साल",
    "story.5.challenge": "हकलाना और कम आत्मविश्वास",
    "story.5.duration": "1 साल",
    "story.5.desc": "वी. अपने हकलाने को लेकर बहुत सचेत थे। हमारे स्पीच पैथोलॉजिस्टों ने न केवल प्रवाह तकनीकों पर काम किया, बल्कि उनका आत्मविश्वास बढ़ाने पर भी काम किया। उन्होंने हाल ही में अपने स्कूल के वार्षिक नाटक में भाग लिया!",

    // Category translations for Blog
    "blog.category.all": "सभी विषय",
    "blog.category.development": "बाल विकास",
    "blog.category.therapy": "थेरेपी सुझाव",
    "blog.category.guides": "माता-पिता मार्गदर्शिका",

    // Blog Post Title/Excerpt Translations
    "blog.post.0.title": "5 लक्षण कि आपके बच्चे को स्पीच थेरेपी की आवश्यकता हो सकती है",
    "blog.post.0.excerpt": "बोलने में देरी के शुरुआती चेतावनी संकेतों को पहचानें और कब किसी विशेषज्ञ स्पीच-लैंग्वेज पैथोलॉजिस्ट से परामर्श लें।",
    "blog.post.1.title": "एबीए थेरेपी को समझना: माता-पिता के लिए एक मार्गदर्शिका",
    "blog.post.1.excerpt": "एप्लाइड बिहेवियर एनालिसिस (ABA) को समझना। यह क्या है, यह कैसे काम करता है, और यह बच्चों के लिए क्यों प्रभावी है।",
    "blog.post.2.title": "प्रारंभिक हस्तक्षेप: समय क्यों मायने रखता है",
    "blog.post.2.excerpt": "शोध बताते हैं कि प्रारंभिक हस्तक्षेप बच्चे के विकासात्मक पथ को महत्वपूर्ण रूप से बदल सकता है। यहाँ बताया गया है कि आपको इंतज़ार क्यों नहीं करना चाहिए।",
    "blog.post.3.title": "घर पर अपने बच्चे के विकास का समर्थन कैसे करें",
    "blog.post.3.excerpt": "थेरेपी क्लिनिक के दरवाजे पर नहीं रुकती। अपने दैनिक जीवन में चिकित्सीय लक्ष्यों को एकीकृत करने के लिए व्यावहारिक, मजेदार गतिविधियों की खोज करें।",
    "blog.post.4.title": "बाल विकास मूल्यांकन के दौरान क्या अपेक्षा करें",
    "blog.post.4.excerpt": "क्या आप अपने बच्चे के आगामी मूल्यांकन को लेकर चिंतित हैं? हम आपके दिमाग को शांत करने के लिए पूरी प्रक्रिया को चरण-दर-चरण समझाते हैं।",
    "blog.post.5.title": "अतिसक्रियता का प्रबंधन: माता-पिता के लिए सुझाव",
    "blog.post.5.excerpt": "अतिसक्रिय बच्चों को ध्यान केंद्रित करने, आवेग को प्रबंधित करने और उनकी ऊर्जा को सही दिशा में लगाने में मदद करने के लिए प्रभावी रणनीतियाँ।",

    // Testimonial Translations
    "testimonial.0.name": "प्रिया शर्मा",
    "testimonial.0.role": "अभिभावक, साउथ बोपल",
    "testimonial.0.text": "कोकून जूनियर हमारे परिवार के लिए एक आशीर्वाद रहा है। मेरे बेटे की स्पीच में सिर्फ 4 महीनों में नाटकीय रूप से सुधार हुआ है। थेरेपिस्ट अविश्वसनीय रूप से धैर्यवान और कुशल हैं। हम हर हफ्ते प्रगति देखते हैं!",
    "testimonial.1.name": "राजेश पटेल",
    "testimonial.1.role": "अभिभावक, साणंद",
    "testimonial.1.text": "हम अपनी बेटी के विकासात्मक देरी को लेकर चिंतित थे, लेकिन कोकून जूनियर की टीम ने पहले दिन से ही हमें सहज कर दिया। उनके व्यापक दृष्टिकोण और माता-पिता के मार्गदर्शन ने वास्तविक बदलाव लाया है।",
    "testimonial.2.name": "मीना देसाई",
    "testimonial.2.role": "अभिभावक, शेला",
    "testimonial.2.text": "यहाँ का एबीए थेरेपी कार्यक्रम उत्कृष्ट है। ऑटिज्म से पीड़ित हमारे बच्चे ने सामाजिक बातचीत और संचार में उल्लेखनीय सुधार दिखाया है। थेरेपिस्ट वास्तव में प्रत्येक बच्चे की परवाह करते हैं।",
    "testimonial.3.name": "अंकित जोशी",
    "testimonial.3.role": "अभिभावक, साउथ बोपल",
    "testimonial.3.text": "मेरा अतिसक्रिय बच्चा स्कूल में संघर्ष कर रहा था। कोकून जूनियर में 6 महीने के बाद, उसकी एकाग्रता में काफी सुधार हुआ है। स्कूल के शिक्षकों ने भी सकारात्मक बदलाव देखा है!",
    "testimonial.4.name": "कविता मोदी",
    "testimonial.4.role": "अभिभावक, साणंद",
    "testimonial.4.text": "ऑक्यूपेशनल थेरेपी सत्रों ने मेरी बेटी की लिखावट और सूक्ष्म मोटर कौशल को बदल दिया है। वह अब ड्राइंग और लिखने का आनंद लेती है, जिससे वह पहले पूरी तरह से बचती थी। धन्यवाद, कोकून जूनियर!",
    "testimonial.5.name": "विक्रम सिंह",
    "testimonial.5.role": "अभिभावक, शेला",
    "testimonial.5.text": "जो बात कोकून जूनियर को अलग बनाती है वह है उनका माता-पिता परामर्श। वे न केवल बच्चे की मदद करते हैं बल्कि हमें यह भी सिखाते हैं कि घर पर प्रगति को कैसे जारी रखा जाए। अहमदाबाद में सर्वश्रेष्ठ बाल विकास केंद्र।",
    "testimonial.6.name": "नेहा त्रिवेदी",
    "testimonial.6.role": "अभिभावक, साउथ बोपल",
    "testimonial.6.text": "हमने कोकून जूनियर को चुनने से पहले कई केंद्रों से परामर्श किया, और यह सबसे अच्छा निर्णय था। मूल्यांकन विस्तृत था, योजना स्पष्ट थी और परिणाम अद्भुत रहे हैं। अत्यधिक अनुशंसित!",
    "testimonial.7.name": "सुरेश मेहता",
    "testimonial.7.role": "अभिभावक, साणंद",
    "testimonial.7.text": "मेरे बेटे को एकाग्रता विकार (attention disorder) का पता चला था और वह स्कूल में पिछड़ रहा था। कोकून जूनियर में केंद्रित थेरेपी ने उसे अपने सहपाठियों के साथ तालमेल बिठाने में मदद की। उनकी समर्पित टीम के लिए आभारी हूँ।"
};

const serviceTranslationMap = {
    "best-speech-therapy-center-ahmedabad": {
        shortDesc: "विशेषज्ञ थेरेपी के माध्यम से बच्चों को बोलने में देरी, हकलाना और संचार चुनौतियों से उबरने में मदद करना।",
        desc: "कोकून जूनियर में स्पीच थेरेपी बच्चों को स्पष्ट संचार कौशल विकसित करने में मदद करने पर केंद्रित है। हमारे प्रमाणित स्पीच-लैंग्वेज पैथोलॉजिस्ट उन बच्चों के साथ काम करते हैं जो बोलने में देरी, स्पष्ट उच्चारण की कमी, हकलाना, भाषा समझने में समस्या और सामाजिक संचार कठिनाइयों का अनुभव कर रहे हैं।"
    },
    "best-aba-therapy-center-ahmedabad": {
        shortDesc: "व्यवहार संबंधी चुनौतियों और विकासात्मक आवश्यकताओं वाले बच्चों की सहायता के लिए एप्लाइड बिहेवियर एनालिसिस (एबीए) थेरेपी।",
        desc: "कोकून जूनियर में एप्लाइड बिहेवियर एनालिसिस (एबीए) थेरेपी ऑटिज्म स्पेक्ट्रम डिसऑर्डर, एडीएचडी और अन्य व्यवहार संबंधी चुनौतियों वाले बच्चों की मदद करती है। हमारे प्रमाणित व्यवहार विश्लेषक नए कौशल सिखाने, चुनौतीपूर्ण व्यवहारों को कम करने और सकारात्मक सामाजिक संबंधों को बढ़ावा देने के लिए वैज्ञानिक रूप से सिद्ध तकनीकों का उपयोग करते हैं।"
    },
    "best-autism-center-ahmedabad": {
        shortDesc: "समग्र विकास के लिए प्रारंभिक पहचान, थेरेपी और माता-पिता के मार्गदर्शन के साथ व्यापक ऑटिज्म सहायता।",
        desc: "कोकून जूनियर में, हम समझते हैं कि ऑटिज्म से पीड़ित हर बच्चा अद्वितीय है। हमारा ऑटिज्म सहायता कार्यक्रम एक व्यापक, व्यक्तिगत योजना बनाने के लिए कई चिकित्सीय दृष्टिकोणों — जिसमें एबीए, स्पीच थेरेपी, ऑक्यूपेशनल थेरेपी और सामाजिक कौशल प्रशिक्षण शामिल हैं — को जोड़ता है।"
    },
    "best-hyperactive-child-center-ahmedabad": {
        shortDesc: "एकाग्रता, ध्यान और आत्म-नियमन में सुधार के लिए एडीएचडी वाले अतिसक्रिय बच्चों के लिए विशेष सहायता।",
        desc: "कोकून जूनियर में हमारा अतिसक्रिय बच्चा कार्यक्रम एडीएचडी और अतिसक्रियता वाले बच्चों के लिए डिज़ाइन किया गया है। व्यवहारिक रणनीतियों, ऑक्यूपेशनल थेरेपी और संरचित गतिविधियों के माध्यम से, हम बच्चों को बेहतर ध्यान, आवेग नियंत्रण और आत्म-नियमन कौशल विकसित करने में मदद करते हैं।"
    }
};

services.forEach(s => {
    const slug = s.slug.replace('-best-child-development-center-ahmedabad', '');
    baselineEN[`service.${slug}.name`] = s.name;
    baselineEN[`service.${slug}.shortDesc`] = s.shortDescription;
    baselineEN[`service.${slug}.description`] = s.description;

    if (!baselineHI[`service.${slug}.name`]) baselineHI[`service.${slug}.name`] = s.name;

    // Use map for specific translations if available
    if (serviceTranslationMap[s.slug]) {
        baselineHI[`service.${slug}.shortDesc`] = serviceTranslationMap[s.slug].shortDesc;
        baselineHI[`service.${slug}.description`] = serviceTranslationMap[s.slug].desc;
    } else {
        baselineHI[`service.${slug}.shortDesc`] = s.shortDescription;
        baselineHI[`service.${slug}.description`] = s.description;
    }

    s.benefits.forEach((benefit, i) => {
        baselineEN[`service.${slug}.benefit.${i}`] = benefit;
        if (!baselineHI[`service.${slug}.benefit.${i}`]) baselineHI[`service.${slug}.benefit.${i}`] = benefit;
    });

    s.steps.forEach((step, i) => {
        baselineEN[`service.${slug}.step.${i}.title`] = step.title;
        baselineEN[`service.${slug}.step.${i}.desc`] = step.description;
        if (!baselineHI[`service.${slug}.step.${i}.title`]) baselineHI[`service.${slug}.step.${i}.title`] = step.title;
        if (!baselineHI[`service.${slug}.step.${i}.desc`]) baselineHI[`service.${slug}.step.${i}.desc`] = step.description;
    });

    s.faqs.forEach((faq, i) => {
        baselineEN[`service.${slug}.faq.${i}.q`] = faq.question;
        baselineEN[`service.${slug}.faq.${i}.a`] = faq.answer;
        if (!baselineHI[`service.${slug}.faq.${i}.q`]) baselineHI[`service.${slug}.faq.${i}.q`] = faq.question;
        if (!baselineHI[`service.${slug}.faq.${i}.a`]) baselineHI[`service.${slug}.faq.${i}.a`] = faq.answer;
    });
});

faqCategories.forEach((cat, cIdx) => {
    baselineEN[`faq.cat.${cIdx}.name`] = cat.category;
    if (!baselineHI[`faq.cat.${cIdx}.name`]) baselineHI[`faq.cat.${cIdx}.name`] = cat.category;

    cat.faqs.forEach((faq, fIdx) => {
        baselineEN[`faq.c${cIdx}.q${fIdx}.q`] = faq.question;
        baselineEN[`faq.c${cIdx}.q${fIdx}.a`] = faq.answer;
        if (!baselineHI[`faq.c${cIdx}.q${fIdx}.q`]) baselineHI[`faq.c${cIdx}.q${fIdx}.q`] = faq.question;
        if (!baselineHI[`faq.c${cIdx}.q${fIdx}.a`]) baselineHI[`faq.c${cIdx}.q${fIdx}.a`] = faq.answer;
    });
});

testimonials.forEach((tm, idx) => {
    baselineEN[`testimonial.${idx}.name`] = tm.name;
    baselineEN[`testimonial.${idx}.role`] = tm.role;
    baselineEN[`testimonial.${idx}.text`] = tm.text;
    if (!baselineHI[`testimonial.${idx}.name`]) baselineHI[`testimonial.${idx}.name`] = tm.name;
    if (!baselineHI[`testimonial.${idx}.role`]) baselineHI[`testimonial.${idx}.role`] = tm.role;
    if (!baselineHI[`testimonial.${idx}.text`]) baselineHI[`testimonial.${idx}.text`] = tm.text;
});

blogPosts.forEach((post, idx) => {
    baselineEN[`blog.post.${idx}.title`] = post.title;
    baselineEN[`blog.post.${idx}.excerpt`] = post.excerpt;
    baselineEN[`blog.post.${idx}.date`] = post.date;
    if (!baselineHI[`blog.post.${idx}.title`]) baselineHI[`blog.post.${idx}.title`] = post.title;
    if (!baselineHI[`blog.post.${idx}.excerpt`]) baselineHI[`blog.post.${idx}.excerpt`] = post.excerpt;
    if (!baselineHI[`blog.post.${idx}.date`]) baselineHI[`blog.post.${idx}.date`] = post.date;
});

blogCategories.forEach(cat => {
    baselineEN[cat.key] = cat.name;
    if (!baselineHI[cat.key]) baselineHI[cat.key] = cat.name;
});

successStories.forEach((st, idx) => {
    baselineEN[`story.${idx}.name`] = st.name;
    baselineEN[`story.${idx}.age`] = st.age;
    baselineEN[`story.${idx}.challenge`] = st.challenge;
    baselineEN[`story.${idx}.duration`] = st.duration;
    baselineEN[`story.${idx}.desc`] = st.story;
    if (!baselineHI[`story.${idx}.name`]) baselineHI[`story.${idx}.name`] = st.name;
    if (!baselineHI[`story.${idx}.age`]) baselineHI[`story.${idx}.age`] = st.age;
    if (!baselineHI[`story.${idx}.challenge`]) baselineHI[`story.${idx}.challenge`] = st.challenge;
    if (!baselineHI[`story.${idx}.duration`]) baselineHI[`story.${idx}.duration`] = st.duration;
    if (!baselineHI[`story.${idx}.desc`]) baselineHI[`story.${idx}.desc`] = st.story;
});

// Final write with sorting
function writeFinal(filePath, dict) {
    const sorted = Object.keys(dict).sort().reduce((acc, key) => {
        acc[key] = dict[key];
        return acc;
    }, {});
    fs.writeFileSync(filePath, JSON.stringify(sorted, null, 2), 'utf8');
}

writeFinal(enPath, baselineEN);
writeFinal(hiPath, baselineHI);

console.log("Full dictionaries rebuilt and saved!");
