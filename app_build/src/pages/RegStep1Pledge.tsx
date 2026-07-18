import { motion } from 'framer-motion';
import SaffronHeader from '../components/SaffronHeader';
import StepIndicator from '../components/StepIndicator';
import FormButton from '../components/FormButton';
import { memberData } from '../data/mockData';
import { useLanguage } from '../LanguageContext';

export default function RegStep1Pledge() {
  const { t } = useLanguage();
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <SaffronHeader compact subtitle={t('nav.step1')} />
      <StepIndicator currentStep={1} />

      <div className="page__content">
        <h2 className="page__title">{t('step1.title')}</h2>

        {/* Pledge Box */}
        <div className="pledge-box">
          <div className="pledge-box__title">
            {t('step1.pledge.title')}
          </div>
          <p>{t('step1.pledge.text')}</p>
        </div>

        {/* Mobile Number */}
        <div className="form-group">
          <label className="form-label">
            {t('step1.mobile')} <span>*</span>
          </label>
          <div className="mobile-input-group">
            <div className="mobile-input-group__prefix">+91</div>
            <input
              className="mobile-input-group__input"
              type="tel"
              defaultValue="98673XXXXX"
              placeholder="98673XXXXX"
              readOnly
            />
          </div>
        </div>

        {/* I Accept Checkbox */}
        <label className="form-checkbox">
          <input type="checkbox" defaultChecked readOnly />
          <span>
            {t('step1.accept')} (<strong>{memberData.mobile}</strong>)
          </span>
        </label>

        <FormButton
          backPath="/"
          nextPath="/register/step-2"
          nextLabel={t('form.continue')}
        />
      </div>
    </motion.div>
  );
}
