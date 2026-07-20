import { motion } from 'framer-motion';
import SaffronHeader from '../components/SaffronHeader';
import StepIndicator from '../components/StepIndicator';
import FormButton from '../components/FormButton';
import { memberData, educationOptions, occupationOptions } from '../data/mockData';
import { useLanguage } from '../LanguageContext';

export default function RegStep3Personal() {
  const { t } = useLanguage();
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <SaffronHeader compact subtitle={t('nav.step3')} />
      <StepIndicator currentStep={3} />

      <div className="page__content">
        <h2 className="page__title">{t('step3.title')}</h2>
        <p className="page__mandatory">{t('form.mandatory')}</p>

        {/* Surname */}
        <div className="form-group">
          <label className="form-label">{t('step3.surname')} <span>*</span></label>
          <input
            className="form-input"
            type="text"
            defaultValue={memberData.surname}
            readOnly
          />
        </div>

        {/* Name + Middle Name */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('step3.name')} <span>*</span></label>
            <input
              className="form-input"
              type="text"
              defaultValue={memberData.name}
              readOnly
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t('step3.middleName')} <span>*</span></label>
            <input
              className="form-input"
              type="text"
              defaultValue={memberData.middleName}
              readOnly
            />
          </div>
        </div>

        {/* Date of Birth */}
        <div className="form-group">
          <label className="form-label">{t('step3.dob')} <span>*</span></label>
          <input
            className="form-input"
            type="text"
            defaultValue={memberData.dob}
            readOnly
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label className="form-label">{t('step3.email')}</label>
          <input
            className="form-input"
            type="email"
            defaultValue={memberData.email}
            readOnly
          />
        </div>

        {/* WhatsApp */}
        <div className="form-group">
          <label className="form-label">{t('step3.whatsapp')}</label>
          <input
            className="form-input"
            type="tel"
            defaultValue={memberData.whatsapp}
            readOnly
          />
        </div>

        {/* Education + Occupation */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('step3.education')} <span>*</span></label>
            <select className="form-select" defaultValue={memberData.education}>
              {educationOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">{t('step3.occupation')} <span>*</span></label>
            <select className="form-select" defaultValue={memberData.occupation}>
              {occupationOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Activity participation checkbox */}
        <label className="form-checkbox" style={{ marginTop: '8px' }}>
          <input type="checkbox" />
          <span>
            {t('step3.participate')}
          </span>
        </label>

        <FormButton
          backPath="/register/step-2"
          nextPath="/register/step-photo"
          nextLabel={t('form.continue')}
        />
      </div>
    </motion.div>
  );
}
