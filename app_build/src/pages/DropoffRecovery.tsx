import { motion } from 'framer-motion';
import PhoneFrame from '../components/PhoneFrame';
import WhatsAppChat from '../components/WhatsAppChat';

export default function DropoffRecovery() {
  const flowSteps = [
    { label: 'Visited Form', emoji: '📝' },
    { label: 'Completed OTP ✅', emoji: '' },
    { label: 'Abandoned', emoji: '❌' },
    { label: '⏰ 3 hours', emoji: '' },
    { label: 'WhatsApp Nudge Sent', emoji: '📲' },
    { label: 'Resumed & Completed 🎉', emoji: '' },
  ];

  return (
    <motion.div
      className="recovery-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="recovery-page__title">
        Drop-off Recovery — No One Left Incomplete
      </h1>
      <p className="recovery-page__subtitle">
        Auto-triggered 3 hours after OTP verification if registration was not completed
      </p>

      {/* Phone Mockup with WhatsApp */}
      <div className="recovery-page__phone-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <PhoneFrame>
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              background: '#ECE5DD',
            }}>
              {/* Simplified WhatsApp header inside phone */}
              <div style={{
                background: '#128C7E',
                color: 'white',
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                fontWeight: 700,
              }}>
                <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS" style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
                <span>MNS Official ✓</span>
              </div>

              {/* Chat content */}
              <div style={{ flex: 1, padding: '12px', overflowY: 'auto' }}>
                <div style={{
                  background: 'white',
                  borderRadius: '0 10px 10px 10px',
                  padding: '12px',
                  fontSize: '12px',
                  lineHeight: 1.6,
                  color: '#2B2B2B',
                  maxWidth: '92%',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
                }}>
                  <p>नमस्कार! 🙏</p>
                  <br />
                  <p>
                    आपण महाराष्ट्र नवनिर्माण सेना युवा सदस्यता नोंदणी
                    सुरू केली होती.
                  </p>
                  <br />
                  <p>
                    अर्धवट राहिली का? काही अडचण आली का?
                  </p>
                  <br />
                  <p>
                    आम्ही मदतीसाठी इथे आहोत — काही प्रश्न असल्यास
                    आम्हाला सांगा. फक्त एका क्लिकवर नोंदणी पूर्ण करा 👇
                  </p>
                  <br />
                  <p style={{ fontWeight: 700 }}>
                    ✅ नोंदणी पूर्ण करा / Complete Registration
                  </p>
                  <p style={{ color: '#53BDEB', fontSize: '11px', wordBreak: 'break-all' }}>
                    mns.org.in/yuva/resume?id=XXXXXX
                  </p>
                  <div style={{
                    textAlign: 'right',
                    fontSize: '10px',
                    color: '#999',
                    marginTop: '6px',
                  }}>
                    2:41 PM ✓✓
                  </div>
                </div>
              </div>
            </div>
          </PhoneFrame>
        </motion.div>
      </div>

      {/* Flow Diagram */}
      <motion.div
        className="recovery-page__flow"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <div className="recovery-flow">
          {flowSteps.map((step, i) => (
            <div key={i} className="recovery-flow__step">
              {i > 0 && <span className="recovery-flow__arrow">→</span>}
              <span>{step.emoji} {step.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Stat Card */}
      <motion.div
        className="recovery-page__stat"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="recovery-page__stat-text">
          📈 Average recovery rate with OTP-gated nudges:{' '}
          <span className="recovery-page__stat-number">34%</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
