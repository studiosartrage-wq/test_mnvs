import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    { icon: '📋', titleMr: 'त्वरित नोंदणी', titleEn: 'Quick & Easy Process' },
    { icon: '🪪', titleMr: 'डिजिटल ओळखपत्र', titleEn: 'Verified Membership' },
    { icon: '📰', titleMr: 'महत्त्वाच्या अपडेट्स', titleEn: 'Stay Informed' },
    { icon: '🤝', titleMr: 'युवा उपक्रम', titleEn: 'Join & Contribute' },
    { icon: '🏛️', titleMr: 'नेतृत्वशी जोडा', titleEn: 'Connect with Leadership' },
    { icon: '🏗️', titleMr: 'महाराष्ट्रासाठी कार्य', titleEn: 'Work for Maharashtra' },
  ];

  const trustBadges = [
    { icon: '👥', titleMr: 'युवांसाठी', titleEn: 'For the Youth' },
    { icon: '🛡️', titleMr: 'सुरक्षित', titleEn: 'Secure & Verified' },
    { icon: '📱', titleMr: 'डिजिटल', titleEn: 'Smart & Simple' },
    { icon: '🏛️', titleMr: 'महाराष्ट्र प्रथम', titleEn: 'Maharashtra First' },
  ];

  return (
    <div className="homepage">
      {/* ─── NAVBAR ─── */}
      <nav className="homepage__nav">
        <div className="homepage__nav-left">
          <img src="/images/mns_logo.png" alt="MNS" className="homepage__nav-logo" />
          <div className="homepage__nav-brand">
            <span className="homepage__nav-brand-mr">महाराष्ट्र नवनिर्माण सेना</span>
            <span className="homepage__nav-brand-en">विद्यार्थी सेना</span>
          </div>
        </div>
        <div className="homepage__nav-links">
          {['Home', 'About', 'Membership', 'Initiatives', 'News', 'Contact'].map((link) => (
            <a key={link} href="#" className={`homepage__nav-link ${link === 'Home' ? 'homepage__nav-link--active' : ''}`}>
              {link}
            </a>
          ))}
        </div>
        <div className="homepage__nav-right">
          <button className="homepage__nav-lang">🌐 मराठी ▾</button>
          <button className="homepage__nav-help" onClick={() => navigate('/admin')}>Help</button>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="homepage__hero">
        <div className="homepage__hero-bg">
          <img src="/images/fort_sketch_bg.png" alt="" className="homepage__hero-bg-img" />
          <div className="homepage__hero-gradient" />
        </div>
        <div className="homepage__hero-content">
          <motion.div
            className="homepage__hero-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="homepage__hero-badge">OFFICIAL DIGITAL PLATFORM</span>
            <h1 className="homepage__hero-title">
              महाराष्ट्र नवनिर्माण सेना<br />
              <span className="homepage__hero-title-accent">युवा डिजिटल सदस्यता</span>
            </h1>
            <p className="homepage__hero-divider">— महाराष्ट्रासाठी विचार • कृती • परिवर्तन —</p>
            <p className="homepage__hero-sub">
              युवाशक्तीला संघटित, सक्षम आणि सक्षम करण्याच्या<br />
              डिजिटल प्रवासाची सुरुवात इथून.
            </p>
            <div className="homepage__hero-ctas">
              <motion.button
                className="homepage__cta-primary"
                onClick={() => navigate('/language')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                नोंदणी सुरू करा →
              </motion.button>
              <motion.button
                className="homepage__cta-outline"
                whileHover={{ scale: 1.03 }}
              >
                प्लॅटफॉर्म माहिती &gt;
              </motion.button>
            </div>
            <div className="homepage__hero-secure">
              🔒 सुरक्षित • अधिकृत • फक्त अधिकृत प्लॅटफॉर्म
            </div>
          </motion.div>
          <motion.div
            className="homepage__hero-visual"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <img src="/images/youth_silhouette.png" alt="Youth of Maharashtra" className="homepage__hero-image" />
          </motion.div>
        </div>
      </section>

      {/* ─── TRUST BADGES ─── */}
      <section className="homepage__trust">
        {trustBadges.map((badge, i) => (
          <motion.div
            key={badge.titleEn}
            className="homepage__trust-item"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <span className="homepage__trust-icon">{badge.icon}</span>
            <div>
              <div className="homepage__trust-title">{badge.titleMr}</div>
              <div className="homepage__trust-sub">{badge.titleEn}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* ─── FEATURES STRIP ─── */}
      <section className="homepage__features">
        {features.map((f, i) => (
          <motion.div
            key={f.titleEn}
            className="homepage__feature-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
          >
            <span className="homepage__feature-icon">{f.icon}</span>
            <div className="homepage__feature-title">{f.titleMr}</div>
            <div className="homepage__feature-sub">{f.titleEn}</div>
          </motion.div>
        ))}
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="homepage__footer">
        <img src="/images/mns_logo.png" alt="MNS" style={{ width: 32, opacity: 0.6 }} />
        <span>© 2026 Maharashtra Navnirman Sena — Youth Digital Membership Platform</span>
      </footer>
    </div>
  );
}
