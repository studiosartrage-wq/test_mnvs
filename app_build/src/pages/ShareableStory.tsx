import { motion } from 'framer-motion';
import PhoneFrame from '../components/PhoneFrame';

export default function ShareableStory() {
  return (
    <motion.div
      className="share-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="share-page__title">Share Your Membership</h1>
      <p className="share-page__subtitle">
        एक क्लिक, लाखो लोकांपर्यंत
      </p>

      <div className="share-page__grid">
        {/* ─── GRAPHIC 1: "I Joined" Classic ─── */}
        <motion.div
          className="share-page__item"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <PhoneFrame>
            <div className="story-screen story-screen--saffron" style={{ backgroundImage: 'url(/images/story_background.png)' }}>
              <div className="story-screen__emblem">
                <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS Logo" style={{ width: '64px', borderRadius: '8px' }} />
              </div>
              <div className="story-screen__title">
                मी MNS युवा सदस्य झालो!
              </div>
              <div className="story-screen__title-en">
                I joined Maharashtra Navnirman Sena
              </div>
              
              <div className="story-screen__card-preview">
                 <div className="story-screen__name">ARJUN PATIL</div>
                 <div className="story-screen__member">Member #4,52,109</div>
                 <div className="story-screen__badge">Top 10,000</div>
              </div>

              <div className="story-screen__footer">
                <div className="story-screen__footer-text">
                  Jai Maharashtra!
                </div>
              </div>
            </div>
          </PhoneFrame>
          <div className="share-page__item-buttons">
            <button className="btn-green">📤 WhatsApp Status</button>
            <button className="btn-purple">📸 Instagram Story</button>
          </div>
        </motion.div>

        {/* ─── GRAPHIC 2: Regional Identity (Nashik) ─── */}
        <motion.div
          className="share-page__item"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <PhoneFrame>
            <div className="story-screen story-screen--gradient" style={{ backgroundImage: 'url(/images/fort_sketch_bg.png)', backgroundBlendMode: 'multiply', backgroundColor: '#e27f49' }}>
              <div className="story-screen__title" style={{ marginTop: '40px' }}>
                नाशिकचा तरुण — MNS सोबत!
              </div>
              <div className="story-screen__title-en">
                Nashik's Youth — With MNS!
              </div>

              <div className="story-screen__card-preview" style={{ marginTop: '20px' }}>
                <div className="story-screen__name">
                  ARJUN PATIL
                </div>
                <div className="story-screen__district">
                  📍 Nashik, Maharashtra
                </div>
                <div className="story-screen__member" style={{ marginTop: '12px' }}>
                  Member #4,52,109
                </div>
                <div className="story-screen__badge">First 100 in Nashik</div>
              </div>

              <div className="story-screen__footer">
                <div className="story-screen__footer-icon">
                  <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS" style={{ width: '24px', borderRadius: '4px' }} />
                </div>
                <div className="story-screen__footer-text">
                  महाराष्ट्र नवनिर्माण सेना
                </div>
              </div>
            </div>
          </PhoneFrame>
          <div className="share-page__item-buttons">
            <button className="btn-green">📤 WhatsApp Status</button>
            <button className="btn-purple">📸 Instagram Story</button>
          </div>
        </motion.div>

        {/* ─── GRAPHIC 3: Maharashtra Spirit ─── */}
        <motion.div
          className="share-page__item"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <PhoneFrame>
            <div className="story-screen story-screen--dark" style={{ backgroundImage: 'url(/images/dynamic_youth_bg.png)', backgroundBlendMode: 'overlay', backgroundColor: '#111' }}>
              <div className="story-screen__title" style={{ marginTop: '30px' }}>
                तुमची महाराष्ट्र शक्ती:
              </div>
              <div className="story-screen__title-en">
                YOUR MAHARASHTRA SPIRIT:
              </div>
              
              <div className="story-screen__icon-large" style={{ margin: '20px 0' }}>
                 <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS" style={{ width: '80px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.4)' }} />
              </div>
              
              <div className="story-screen__title" style={{ fontSize: '24px' }}>
                युवा नेतृत्व
              </div>
              <div className="story-screen__title-en" style={{ letterSpacing: '2px' }}>
                YUVA NETRUTVA
              </div>
              
              <div className="story-screen__card-preview" style={{ marginTop: '20px', background: 'rgba(0,0,0,0.4)' }}>
                <div className="story-screen__name" style={{ fontSize: '14px' }}>
                  ARJUN PATIL | Member #4,52,109
                </div>
                <div className="story-screen__desc" style={{ marginTop: '8px' }}>
                  A leader who speaks for the youth of Maharashtra — bold, clear, and fearless.
                </div>
              </div>
              
              <div className="story-screen__footer">
                <div className="story-screen__footer-text" style={{ fontSize: '10px', opacity: 0.8 }}>
                  Discover yours at mns.org.in/yuva
                </div>
              </div>
            </div>
          </PhoneFrame>
          <div className="share-page__item-buttons">
            <button className="btn-green">📤 WhatsApp Status</button>
            <button className="btn-purple">📸 Instagram Story</button>
          </div>
        </motion.div>
      </div>

      <p className="share-page__note">
        📍 Graphics auto-adapt to your district — Mumbai, Nashik, Pune,
        Aurangabad, Nagpur each get a unique regional version.
      </p>
    </motion.div>
  );
}
