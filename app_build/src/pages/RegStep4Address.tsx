import { motion } from 'framer-motion';
import SaffronHeader from '../components/SaffronHeader';
import StepIndicator from '../components/StepIndicator';
import FormButton from '../components/FormButton';
import { memberData, districtOptions } from '../data/mockData';
import { useLanguage } from '../LanguageContext';

export default function RegStep4Address() {
  const { t } = useLanguage();
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <SaffronHeader compact subtitle={t('nav.step4')} />
      <StepIndicator currentStep={5} />

      <div className="page__content">
        <h2 className="page__title">{t('step4.title')}</h2>
        <p className="page__mandatory">{t('form.mandatory')}</p>

        {/* Permanent Address */}
        <div className="form-group">
          <label className="form-label">{t('step4.permanent')} <span>*</span></label>
          <textarea
            className="form-textarea"
            defaultValue={memberData.address}
            readOnly
          />
        </div>

        {/* PIN Code */}
        <div className="form-group">
          <label className="form-label">{t('step4.pincode')}</label>
          <input
            className="form-input"
            type="text"
            defaultValue={memberData.pinCode}
            readOnly
          />
        </div>

        {/* District */}
        <div className="form-group">
          <label className="form-label">{t('step4.district')} <span>*</span></label>
          <select className="form-select" defaultValue={memberData.district}>
            {districtOptions.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Loksabha + Vidhansabha */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('step4.loksabha')} <span>*</span></label>
            <select className="form-select" defaultValue={memberData.loksabha}>
              <option value="Thane">Thane</option>
              <option value="Kalyan">Kalyan</option>
              <option value="Bhiwandi">Bhiwandi</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">{t('step4.vidhansabha')} <span>*</span></label>
            <select className="form-select" defaultValue={memberData.vidhansabha}>
              <option value="Thane (West)">Thane (West)</option>
              <option value="Thane (East)">Thane (East)</option>
              <option value="Ovala-Majiwada">Ovala-Majiwada</option>
            </select>
          </div>
        </div>

        {/* Native Village + Taluka */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('step4.village')}</label>
            <input
              className="form-input"
              type="text"
              defaultValue={memberData.nativeVillage}
              readOnly
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t('step4.taluka')}</label>
            <input
              className="form-input"
              type="text"
              defaultValue={memberData.taluka}
              readOnly
            />
          </div>
        </div>

        <FormButton
          backPath="/register/step-photo"
          nextPath="/register/step-5"
          nextLabel={t('step4.btn')}
        />
      </div>
    </motion.div>
  );
}
