import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Globe } from 'lucide-react';
import { WolfAvatar } from './wolf-avatar';
import './styles.css';
import { createLead } from '../api';

type Language = 'de' | 'en';

type ChatStep = 
  | 'welcome'
  | 'product'
  | 'customer'
  | 'property'
  | 'project'
  | 'quantity'
  | 'material'
  | 'budget'
  | 'timeline'
  | 'contact'
  | 'thankyou';

interface FormData {
  language: Language;
  product: string;
  customer: string;
  property: string;
  project: string;
  quantity: string;
  material: string;
  budget: string;
  timeline: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  whatsapp: string;
  city: string;
  country: string;
}

const translations = {
  de: {
    greeting: 'Hallo! Ich bin hier, um Ihnen zu helfen.',
    subGreeting: 'Lassen Sie uns gemeinsam Ihr perfektes Projekt planen.',
    product: 'Wofür interessieren Sie sich?',
    customer: 'Wer sind Sie?',
    property: 'Art der Immobilie?',
    project: 'Art des Projekts?',
    quantity: 'Wie viele Einheiten benötigen Sie?',
    material: 'Bevorzugtes Material?',
    budget: 'Ihr Budget?',
    timeline: 'Wann möchten Sie beginnen?',
    contact: 'Ihre Kontaktdaten',
    thankYou: 'Vielen Dank!',
    thankYouMessage: 'Wir werden uns in Kürze bei Ihnen melden.',
    firstName: 'Vorname',
    lastName: 'Nachname',
    phone: 'Telefon',
    city: 'Stadt',
    country: 'Land',
    submit: 'Absenden',
    typing: 'tippt...',
    windows: 'Fenster',
    doors: 'Türen',
    carpentry: 'Schreinerei',
    homeowner: 'Hausbesitzer',
    business: 'Unternehmen',
    architect: 'Architekt',
    house: 'Haus',
    apartment: 'Wohnung',
    commercial: 'Gewerbe',
    renovation: 'Renovierung',
    newbuild: 'Neubau',
    wood: 'Holz',
    aluminum: 'Aluminium',
    mixed: 'Holz-Aluminium',
    immediately: 'Sofort',
    flexible: 'Flexibel',
  },
  en: {
    greeting: 'Hello! I\'m here to help you.',
    subGreeting: 'Let\'s plan your perfect project together.',
    product: 'What are you interested in?',
    customer: 'Who are you?',
    property: 'Type of property?',
    project: 'Type of project?',
    quantity: 'How many units do you need?',
    material: 'Preferred material?',
    budget: 'Your budget?',
    timeline: 'When would you like to start?',
    contact: 'Your contact details',
    thankYou: 'Thank you!',
    thankYouMessage: 'We will get back to you shortly.',
    firstName: 'First Name',
    lastName: 'Last Name',
    phone: 'Phone',
    city: 'City',
    country: 'Country',
    submit: 'Submit',
    typing: 'typing...',
    windows: 'Windows',
    doors: 'Doors',
    carpentry: 'Carpentry',
    homeowner: 'Homeowner',
    business: 'Business',
    architect: 'Architect',
    house: 'House',
    apartment: 'Apartment',
    commercial: 'Commercial',
    renovation: 'Renovation',
    newbuild: 'New Build',
    wood: 'Wood',
    aluminum: 'Aluminum',
    mixed: 'Wood-Aluminum',
    immediately: 'Immediately',
    flexible: 'Flexible',
  },
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    language: 'de', // Default to German
    product: '',
    customer: '',
    property: '',
    project: '',
    quantity: '',
    material: '',
    budget: '',
    timeline: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    whatsapp: '',
    city: '',
    country: '',
  });

  const t = translations[formData.language];

  const steps: ChatStep[] = [
    'welcome',
    'product',
    'customer',
    'property',
    'project',
    'quantity',
    'material',
    'budget',
    'timeline',
    'contact',
    'thankyou',
  ];

  const currentStep = steps[stepIndex];
  const currentStepIndex = stepIndex;
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const toggleLanguage = () => {
    setFormData({
      ...formData,
      language: formData.language === 'de' ? 'en' : 'de',
      // store preferred language field immediately
      // mapping will be sent on submit as `custom_preferred_language`
    });
  };

  const handleChoice = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
    
    // Simulate typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      moveToNextStep();
    }, 600);
  };

  const moveToNextStep = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) setStepIndex((s) => s - 1);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Show loading
    setIsSubmitting(true);
    setSubmitError(null);
    // Basic email validation
    const email = formData.email?.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setIsSubmitting(false);
      setSubmitError(formData.language === 'de' ? 'Ungültige E-Mail-Adresse' : 'Invalid email address');
      return;
    }

    // Prepare payload mapping exactly to Frappe fields
    const langMap: Record<string, string> = {
      de: 'German',
      en: 'English',
    };

    const payload = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email_id: formData.email,
      mobile_no: formData.phone,
      whatsapp_no: formData.whatsapp,
      country: formData.country,
      city: formData.city,
      custom_preferred_language: langMap[formData.language] ?? '',
      custom_customer_type: formData.customer,
      custom_product_interest: formData.product,
      custom_project_type: formData.project,
      custom_property_type: formData.property,
      custom_quantity: formData.quantity,
      custom_material_preference: formData.material,
      custom_budget: formData.budget,
      custom_timeline: formData.timeline,
    };

    createLead(payload)
      .then(() => {
        setIsSubmitting(false);
        const thankIdx = steps.indexOf('thankyou');
        if (thankIdx >= 0) setStepIndex(thankIdx);
      })
      .catch((err: any) => {
        setIsSubmitting(false);
        setSubmitError(err?.message || 'Submission failed');
      });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'welcome':
        return (
          <div className="space-y-4">
            <BotMessage message={t.greeting} />
            <BotMessage message={t.subGreeting} />
            <div className="flex justify-end">
              <OptionButton onClick={() => handleChoice('product', '')}>
                {formData.language === 'de' ? 'Los geht\'s!' : 'Let\'s start!'}
              </OptionButton>
            </div>
          </div>
        );

      case 'product':
        return (
          <div className="space-y-4">
            <BotMessage message={t.product} />
            <div className="flex flex-col gap-2">
              <OptionButton onClick={() => handleChoice('product', 'windows')}>
                {t.windows}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('product', 'doors')}>
                {t.doors}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('product', 'carpentry')}>
                {t.carpentry}
              </OptionButton>
            </div>
          </div>
        );

      case 'customer':
        return (
          <div className="space-y-4">
            <BotMessage message={t.customer} />
            <div className="flex flex-col gap-2">
              <OptionButton onClick={() => handleChoice('customer', 'homeowner')}>
                {t.homeowner}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('customer', 'business')}>
                {t.business}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('customer', 'architect')}>
                {t.architect}
              </OptionButton>
            </div>
          </div>
        );

      case 'property':
        return (
          <div className="space-y-4">
            <BotMessage message={t.property} />
            <div className="flex flex-col gap-2">
              <OptionButton onClick={() => handleChoice('property', 'house')}>
                {t.house}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('property', 'apartment')}>
                {t.apartment}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('property', 'commercial')}>
                {t.commercial}
              </OptionButton>
            </div>
          </div>
        );

      case 'project':
        return (
          <div className="space-y-4">
            <BotMessage message={t.project} />
            <div className="flex flex-col gap-2">
              <OptionButton onClick={() => handleChoice('project', 'renovation')}>
                {t.renovation}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('project', 'newbuild')}>
                {t.newbuild}
              </OptionButton>
            </div>
          </div>
        );

      case 'quantity':
        return (
          <div className="space-y-4">
            <BotMessage message={t.quantity} />
            <div className="flex flex-col gap-2">
              <OptionButton onClick={() => handleChoice('quantity', '1-3')}>1-3</OptionButton>
              <OptionButton onClick={() => handleChoice('quantity', '4-10')}>4-10</OptionButton>
              <OptionButton onClick={() => handleChoice('quantity', '10+')}>10+</OptionButton>
            </div>
          </div>
        );

      case 'material':
        return (
          <div className="space-y-4">
            <BotMessage message={t.material} />
            <div className="flex flex-col gap-2">
              <OptionButton onClick={() => handleChoice('material', 'wood')}>
                {t.wood}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('material', 'aluminum')}>
                {t.aluminum}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('material', 'mixed')}>
                {t.mixed}
              </OptionButton>
            </div>
          </div>
        );

      case 'budget':
        return (
          <div className="space-y-4">
            <BotMessage message={t.budget} />
            <div className="flex flex-col gap-2">
              <OptionButton onClick={() => handleChoice('budget', 'under5k')}>
                &lt; €5.000
              </OptionButton>
              <OptionButton onClick={() => handleChoice('budget', '5k-15k')}>
                €5.000 - €15.000
              </OptionButton>
              <OptionButton onClick={() => handleChoice('budget', '15k-30k')}>
                €15.000 - €30.000
              </OptionButton>
              <OptionButton onClick={() => handleChoice('budget', 'over30k')}>
                &gt; €30.000
              </OptionButton>
            </div>
          </div>
        );

      case 'timeline':
        return (
          <div className="space-y-4">
            <BotMessage message={t.timeline} />
            <div className="flex flex-col gap-2">
              <OptionButton onClick={() => handleChoice('timeline', 'urgent')}>
                {t.immediately}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('timeline', '1-3months')}>
                1-3 {formData.language === 'de' ? 'Monate' : 'months'}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('timeline', '3-6months')}>
                3-6 {formData.language === 'de' ? 'Monate' : 'months'}
              </OptionButton>
              <OptionButton onClick={() => handleChoice('timeline', 'flexible')}>
                {t.flexible}
              </OptionButton>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-4">
            <BotMessage message={t.contact} />
            <form onSubmit={handleContactSubmit} className="space-y-3">
              <input
                type="text"
                placeholder={t.firstName}
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-sm"
                required
              />
              <input
                type="text"
                placeholder={t.lastName}
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-sm"
                required
              />
              <input
                type="email"
                placeholder={formData.language === 'de' ? 'E-Mail' : 'Email'}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-sm"
                required
              />
              <input
                type="tel"
                placeholder={t.phone}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-sm"
                required
              />
              <input
                type="tel"
                placeholder={formData.language === 'de' ? 'WhatsApp (optional)' : 'WhatsApp (optional)'}
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-sm"
              />
              <input
                type="text"
                placeholder={t.city}
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-sm"
                required
              />
              <input
                type="text"
                placeholder={t.country}
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-sm"
                required
              />
              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#D4AF37] text-[#5A5A5A] rounded-lg hover:bg-[#C9A12C] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-medium"
                disabled={isSubmitting || !(formData.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))}
              >
                {isSubmitting ? (formData.language === 'de' ? 'Sende...' : 'Sending...') : t.submit}
                <Send className="w-4 h-4" />
              </button>
              {submitError && (
                <div className="text-sm text-red-600">{submitError}. {formData.language === 'de' ? 'Bitte erneut versuchen.' : 'Please try again.'}</div>
              )}
            </form>
          </div>
        );

      case 'thankyou':
        return (
          <div className="space-y-4 text-center py-8">
            <div className="w-16 h-16 mx-auto bg-[#D4AF37] rounded-full flex items-center justify-center shadow-lg">
              <svg
                className="w-8 h-8 text-[#5A5A5A]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-2xl text-gray-800">{t.thankYou}</h3>
            <p className="text-gray-600">{t.thankYouMessage}</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Floating Avatar */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-20 h-20 md:w-24 md:h-24 rounded-full shadow-2xl bg-white border-4 border-[#5A5A5A] overflow-hidden z-50 group"
          >
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(212, 175, 55, 0.4)',
                  '0 0 0 12px rgba(212, 175, 55, 0)',
                  '0 0 0 0 rgba(212, 175, 55, 0)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full"
            />
            <WolfAvatar className="w-full h-full p-2" animated={true} />
            
            {/* Active indicator */}
            <motion.div
              className="absolute bottom-2 right-2 w-3 h-3 bg-[#D4AF37] rounded-full border-2 border-white shadow-md"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            className="fixed bottom-6 right-6 w-[90vw] md:w-[360px] h-[75vh] md:h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden z-50 border-2 border-[#5A5A5A]"
          >
            {/* Header */}
            <div className="bg-[#5A5A5A] px-5 py-3.5 flex items-center gap-3 relative">
              <div className="w-10 h-10 rounded-full bg-white p-1.5 shadow-md">
                <WolfAvatar className="w-full h-full" animated={false} />
              </div>
              <div className="flex-1">
                <h3 className="text-white tracking-tight text-sm">Schreinerei Wolf</h3>
                <p className="text-xs text-gray-300">Online</p>
              </div>
              
              <button
                onClick={handleBack}
                disabled={stepIndex === 0}
                className="px-2 py-1 mr-2 bg-[#4A4A4A] hover:bg-[#3A3A3A] text-white text-xs rounded transition-colors flex items-center gap-1 disabled:opacity-50"
                title={formData.language === 'de' ? 'Zurück' : 'Back'}
              >
                {formData.language === 'de' ? 'Zurück' : 'Back'}
              </button>

              {/* Language Toggle */}
              <button
                onClick={toggleLanguage}
                className="px-2 py-1 bg-[#4A4A4A] hover:bg-[#3A3A3A] text-white text-xs rounded transition-colors flex items-center gap-1"
                title={formData.language === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln'}
              >
                <Globe className="w-3 h-3" />
                {formData.language === 'de' ? 'EN' : 'DE'}
              </button>
              
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-white transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Bar */}
            {currentStep !== 'thankyou' && (
              <div className="h-1 bg-gray-100">
                <motion.div
                  className="h-full bg-[#D4AF37]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            )}

            {/* Chat Content */}
            <div className="h-[calc(100%-4rem)] overflow-y-auto p-5 space-y-4 bg-gray-50">
              {renderStepContent()}

              {isTyping && (
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <div className="flex gap-1">
                    <motion.div
                      className="w-2 h-2 bg-gray-400 rounded-full"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                      className="w-2 h-2 bg-gray-400 rounded-full"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: 0.15 }}
                    />
                    <motion.div
                      className="w-2 h-2 bg-gray-400 rounded-full"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: 0.3 }}
                    />
                  </div>
                  <span>{t.typing}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function BotMessage({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white p-1 border-2 border-gray-800 shadow-sm">
        <WolfAvatar className="w-full h-full" animated={false} />
      </div>
      <div className="bg-white px-4 py-3 rounded-xl rounded-tl-sm shadow-sm border border-gray-200 max-w-[85%]">
        <p className="text-gray-800">{message}</p>
      </div>
    </motion.div>
  );
}

function OptionButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="px-5 py-3 bg-white text-gray-800 rounded-lg hover:bg-[#D4AF37] hover:text-[#5A5A5A] transition-all duration-200 shadow-sm hover:shadow-md border border-gray-200 hover:border-[#D4AF37] text-left font-medium"
    >
      {children}
    </motion.button>
  );
}