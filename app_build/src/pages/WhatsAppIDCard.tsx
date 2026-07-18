import { motion } from 'framer-motion';
import WhatsAppChat from '../components/WhatsAppChat';
import MembershipCard from '../components/MembershipCard';
import { memberData } from '../data/mockData';

export default function WhatsAppIDCard() {
  return (
    <motion.div
      className="wa-card-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="wa-card-page__title">
        📲 WhatsApp ID Card Delivery
      </h1>

      <div className="wa-card-page__layout">
        {/* LEFT — WhatsApp Chat Mock */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <WhatsAppChat>
            <div className="whatsapp-chat__bubble">
              <p>
                🎉 <strong>नमस्कार {memberData.name}!</strong> महाराष्ट्र
                नवनिर्माण सेनेमध्ये तुमचे हार्दिक स्वागत आहे!
              </p>
              <br />
              <p>
                तुमचा सदस्यता क्रमांक:{' '}
                <strong>{memberData.membershipId}</strong>
              </p>
              <p>
                कालावधी: {memberData.validFrom}–{memberData.validTo}
              </p>
              <br />
              <p>
                तुमचे डिजिटल ID Card खाली पाठवले आहे. हे तुमची ओळख
                आहे — अभिमानाने शेअर करा! 🏅
              </p>

              {/* Card as "image" in chat */}
              <div className="whatsapp-chat__bubble-image">
                <MembershipCard />
              </div>

              <div className="whatsapp-chat__timestamp">
                2:34 PM ✓✓
              </div>
            </div>
          </WhatsAppChat>
        </motion.div>

        {/* RIGHT — Zoomed ID Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <MembershipCard large />

          <div className="wa-card-page__actions">
            <button className="btn-continue" style={{ maxWidth: '200px' }}>
              📲 Download Card
            </button>
            <button className="btn-green">
              Share on WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
