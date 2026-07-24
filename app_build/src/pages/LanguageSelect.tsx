import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';

export default function LanguageSelect() {
  const navigate = useNavigate();
  const { setLanguage } = useLanguage();

  const handleLanguageSelect = (lang: 'en' | 'mr') => {
    setLanguage(lang);
    navigate('/register/step-1');
  };

  return (
    <motion.div
      className="language-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Saffron Header */}
      <div className="language-page__header">
        <div className="language-page__pattern-overlay" style={{ backgroundImage: 'url(/images/youth_silhouette.png)' }}></div>
        <div className="language-page__emblem">
          <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS Logo" className="language-page__logo-img" />
        </div>
        <div className="language-page__header-content">
          <h1 className="language-page__title">महाराष्ट्र नवनिर्माण सेना</h1>
          <p className="language-page__subtitle">
            प्राथमिक सदस्य नोंदणी अर्ज
          </p>
        </div>
      </div>

      <div className="language-page__cultural-strip" style={{ backgroundImage: 'url(/images/fort_silhouette.png)' }}></div>

      {/* Language Selection */}
      <div className="language-page__body">
        <div className="language-page__prompt">
          <div className="language-page__prompt-mr">भाषा निवडा</div>
          <div className="language-page__prompt-en">Select Language</div>
        </div>

        <div className="language-page__buttons">
          <motion.button
            className="language-btn"
            onClick={() => handleLanguageSelect('mr')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="language-btn__circle language-btn__circle--mr">म</div>
            <span className="language-btn__label language-btn__label--mr">मराठी</span>
          </motion.button>

          <motion.button
            className="language-btn"
            onClick={() => handleLanguageSelect('en')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="language-btn__circle">E</div>
            <span className="language-btn__label">English</span>
          </motion.button>
        </div>
      </div>

    </motion.div>
  );
}
