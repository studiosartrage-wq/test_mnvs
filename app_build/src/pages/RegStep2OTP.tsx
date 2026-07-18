import { motion } from 'framer-motion';
import SaffronHeader from '../components/SaffronHeader';
import StepIndicator from '../components/StepIndicator';
import FormButton from '../components/FormButton';
import { otpDigits } from '../data/mockData';
import { useLanguage } from '../LanguageContext';

export default function RegStep2OTP() {
  const { t } = useLanguage();
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <SaffronHeader compact subtitle={t('nav.step2')} />
      <StepIndicator currentStep={2} />

      <div className="page__content">
        <h2 className="page__title">{t('step2.title')}</h2>
        <p className="otp-page__subtitle">
          {t('step2.subtitle')}
        </p>

        {/* OTP Boxes */}
        <div className="otp-boxes">
          {otpDigits.map((digit, index) => (
            <motion.div
              key={index}
              className="otp-box otp-box--filled"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              {digit}
            </motion.div>
          ))}
        </div>

        {/* Timer */}
        <div className="otp-timer">
          {t('step2.timer')}{' '}
          <span className="otp-timer__time">00:58</span>
          <span className="otp-timer__resend">{t('step2.resend')}</span>
        </div>

        <FormButton
          backPath="/register/step-1"
          nextPath="/register/step-3"
          nextLabel={t('step2.btn')}
        />
      </div>
    </motion.div>
  );
}
