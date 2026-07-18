import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SaffronHeader from '../components/SaffronHeader';
import StepIndicator from '../components/StepIndicator';
import MembershipCard from '../components/MembershipCard';
import { memberData } from '../data/mockData';
import { useLanguage } from '../LanguageContext';

export default function RegStep5Success() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [counter, setCounter] = useState(452109);

  /* Animated counter ticking upward */
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const formattedCounter = counter.toLocaleString('en-IN');

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <SaffronHeader compact subtitle={t('nav.step5')} />
      <StepIndicator currentStep={6} />

      <div className="page__content success-page">
        {/* Success Icon */}
        <motion.div
          className="success-page__icon"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
        >
          ✅
        </motion.div>

        <h2 className="success-page__title-mr">🎉 नोंदणी यशस्वी झाली!</h2>
        <p className="success-page__title-en">Registration Successful!</p>

        {/* Membership Card Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <MembershipCard />
        </motion.div>

        {/* Confirmation Status Chips */}
        <div className="success-page__statuses">
          <motion.div
            className="status-chip"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            ✅ SMS Sent to {memberData.mobile}
          </motion.div>
          <motion.div
            className="status-chip"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.85 }}
          >
            ✅ WhatsApp Confirmation Sent
          </motion.div>
          <motion.div
            className="status-chip"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0 }}
          >
            ✅ Email Sent to {memberData.email}
          </motion.div>
        </div>

        {/* Section Title */}
        <p className="success-page__section-title">
          📲 Your Digital ID Card has been sent on WhatsApp!
        </p>

        {/* CTAs */}
        <div className="success-page__ctas">
          <button
            className="btn-continue"
            onClick={() => navigate('/whatsapp-card')}
            style={{ maxWidth: '320px' }}
          >
            View Your ID Card →
          </button>
          <button
            className="btn-outline"
            onClick={() => navigate('/share')}
          >
            📤 Share Your Story
          </button>
        </div>

        {/* Live Counter */}
        <motion.div
          className="success-page__counter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="success-page__counter-fire">🔥</div>
          <div className="success-page__counter-text">
            You are Member{' '}
            <span className="success-page__counter-number" key={counter}>
              #{formattedCounter}
            </span>
          </div>
          <div className="success-page__counter-sub">
            Maharashtra is growing!
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
