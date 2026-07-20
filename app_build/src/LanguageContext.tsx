import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'mr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    'nav.step1': 'Primary Membership Registration',
    'nav.step2': 'OTP Verification',
    'nav.step3': 'Personal Details',
    'nav.step4': 'Address Details',
    'nav.step5': 'Registration Complete',
    
    'form.mandatory': '* Mandatory Fields',
    'form.continue': 'Continue',
    
    'step1.title': 'Primary Membership Registration Form',
    'step1.pledge.title': '📜 Membership Pledge',
    'step1.pledge.text': 'I hereby declare that I am a citizen of India and have completed 18 years of age. I believe in the principles and programs of Maharashtra Navnirman Sena. I will abide by the constitution of the party and work for the betterment of Maharashtra.',
    'step1.mobile': 'Mobile Number',
    'step1.accept': 'I accept the above pledge and confirm that the mobile number belongs to me.',
    
    'step2.title': 'One Time Password',
    'step2.subtitle': 'We just sent a 4 digit One Time Password (OTP) to your mobile. Please type it below.',
    'step2.timer': "Didn't get OTP?",
    'step2.resend': 'Send Again',
    'step2.btn': 'Verify & Continue',
    
    'step3.title': 'Personal Details',
    'step3.surname': 'Surname',
    'step3.name': 'Name',
    'step3.middleName': 'Middle Name',
    'step3.dob': 'Date of Birth',
    'step3.email': 'Email ID',
    'step3.whatsapp': 'WhatsApp Number (if different)',
    'step3.education': 'Education',
    'step3.occupation': 'Occupation',
    'step3.participate': 'I would like to participate in the day-to-day activities of Maharashtra Navnirman Sena',
    
    'step4.title': 'Address',
    'step4.permanent': 'Permanent Address',
    'step4.pincode': 'PIN Code',
    'step4.district': 'District',
    'step4.loksabha': 'Loksabha Matdar Sangh',
    'step4.vidhansabha': 'Vidhansabha Matdar Sangh',
    'step4.village': 'Native Village',
    'step4.taluka': 'Taluka',
    'step4.btn': 'Submit Registration',

    'nav.stepPhoto': 'Photo Upload',
    'stepPhoto.title': 'Upload Your Photo',
    'stepPhoto.sub': 'This photo will appear on your digital membership ID card',
    'stepPhoto.takePhoto': 'Take Photo',
    'stepPhoto.takeSub': 'Use your camera for a live selfie',
    'stepPhoto.upload': 'Upload from Gallery',
    'stepPhoto.uploadSub': 'Select an existing photo from your device',
    'stepPhoto.capture': 'Capture',
    'stepPhoto.retake': 'Retake / Change Photo',
    'stepPhoto.guidelines': 'Photo Guidelines',
    'stepPhoto.g1': 'Clear face visible, well-lit',
    'stepPhoto.g2': 'Plain background preferred',
    'stepPhoto.g3': 'Passport-style or selfie works',
    'stepPhoto.g4': 'No sunglasses, hats, or group photos',
  },
  mr: {
    'nav.step1': 'प्राथमिक सदस्य नोंदणी',
    'nav.step2': 'OTP पडताळणी',
    'nav.step3': 'वैयक्तिक माहिती',
    'nav.step4': 'पत्ता आणि संपर्क',
    'nav.step5': 'नोंदणी पूर्ण झाली',
    
    'form.mandatory': '* अनिवार्य माहिती',
    'form.continue': 'पुढे जा',
    
    'step1.title': 'प्राथमिक सदस्य नोंदणी अर्ज',
    'step1.pledge.title': '📜 सदस्यत्व प्रतिज्ञा',
    'step1.pledge.text': 'मी याद्वारे जाहीर करतो की मी भारताचा नागरिक असून माझी १८ वर्षे पूर्ण झाली आहेत. माझा महाराष्ट्र नवनिर्माण सेनेच्या ध्येय आणि धोरणांवर विश्वास आहे. मी पक्षाच्या संविधानाचे पालन करीन आणि महाराष्ट्राच्या भल्यासाठी कार्य करेन.',
    'step1.mobile': 'मोबाईल क्रमांक',
    'step1.accept': 'मी वरील प्रतिज्ञा स्वीकारतो आणि मोबाईल क्रमांक माझाच असल्याची खात्री देतो.',
    
    'step2.title': 'वन टाईम पासवर्ड (OTP)',
    'step2.subtitle': 'आम्ही तुमच्या मोबाईलवर ४ अंकी OTP पाठवला आहे. कृपया तो खाली टाका.',
    'step2.timer': "OTP मिळाला नाही?",
    'step2.resend': 'पुन्हा पाठवा',
    'step2.btn': 'पडताळणी करा आणि पुढे जा',
    
    'step3.title': 'वैयक्तिक माहिती',
    'step3.surname': 'आडनाव',
    'step3.name': 'नाव',
    'step3.middleName': 'मधले नाव',
    'step3.dob': 'जन्म तारीख',
    'step3.email': 'ई-मेल आयडी',
    'step3.whatsapp': 'व्हॉट्सॲप क्रमांक',
    'step3.education': 'शिक्षण',
    'step3.occupation': 'व्यवसाय',
    'step3.participate': 'मला महाराष्ट्र नवनिर्माण सेनेच्या दैनंदिन कामकाजात सहभागी व्हायला आवडेल',
    
    'step4.title': 'पत्ता आणि संपर्क',
    'step4.permanent': 'कायमचा पत्ता',
    'step4.pincode': 'पिन कोड',
    'step4.district': 'जिल्हा',
    'step4.loksabha': 'लोकसभा मतदारसंघ',
    'step4.vidhansabha': 'विधानसभा मतदारसंघ',
    'step4.village': 'मूळ गाव',
    'step4.taluka': 'तालुका',
    'step4.btn': 'नोंदणी पूर्ण करा',

    'nav.stepPhoto': 'फोटो अपलोड',
    'stepPhoto.title': 'तुमचा फोटो अपलोड करा',
    'stepPhoto.sub': 'हा फोटो तुमच्या डिजिटल सदस्यत्व ओळखपत्रावर दिसेल',
    'stepPhoto.takePhoto': 'फोटो काढा',
    'stepPhoto.takeSub': 'लाईव्ह सेल्फीसाठी कॅमेरा वापरा',
    'stepPhoto.upload': 'गॅलरीतून अपलोड करा',
    'stepPhoto.uploadSub': 'तुमच्या डिव्हाइसवरून फोटो निवडा',
    'stepPhoto.capture': 'कॅप्चर करा',
    'stepPhoto.retake': 'पुन्हा काढा / बदला',
    'stepPhoto.guidelines': 'फोटो मार्गदर्शक तत्त्वे',
    'stepPhoto.g1': 'चेहरा स्पष्ट दिसावा, चांगला प्रकाश',
    'stepPhoto.g2': 'साधी पार्श्वभूमी श्रेयस्कर',
    'stepPhoto.g3': 'पासपोर्ट स्टाईल किंवा सेल्फी चालेल',
    'stepPhoto.g4': 'सनग्लासेस, टोपी किंवा ग्रुप फोटो नको',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return (translations[language] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
