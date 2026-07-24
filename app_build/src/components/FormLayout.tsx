import type { ReactNode } from 'react';
import { usePhoto } from '../PhotoContext';
import { memberData } from '../data/mockData';

interface FormLayoutProps {
  children: ReactNode;
  currentStep: number;
  stepTitle: string;
  stepSubtitle: string;
}

const steps = [
  { num: 1, label: 'Pledge', labelMr: 'प्रतिज्ञा' },
  { num: 2, label: 'OTP Verify', labelMr: 'OTP सत्यापन' },
  { num: 3, label: 'Personal Details', labelMr: 'वैयक्तिक माहिती' },
  { num: 4, label: 'Photo Upload', labelMr: 'फोटो अपलोड' },
  { num: 5, label: 'Address', labelMr: 'पत्ता' },
  { num: 6, label: 'Complete', labelMr: 'पूर्ण' },
];

export default function FormLayout({ children, currentStep, stepTitle, stepSubtitle }: FormLayoutProps) {
  const { photo } = usePhoto();
  const fullName = `${memberData.name} ${memberData.middleName} ${memberData.surname}`;

  return (
    <div className="form-layout">
      {/* ─── LEFT SIDEBAR ─── */}
      <aside className="form-layout__sidebar">
        <div className="form-layout__sidebar-header">
          <h2 className="form-layout__sidebar-title">
            <span className="form-layout__sidebar-title-accent">{stepTitle}</span>
          </h2>
          <p className="form-layout__sidebar-sub">{stepSubtitle}</p>
        </div>

        <div className="form-layout__steps">
          {steps.map((s) => (
            <div
              key={s.num}
              className={`form-layout__step ${
                s.num === currentStep
                  ? 'form-layout__step--active'
                  : s.num < currentStep
                  ? 'form-layout__step--done'
                  : ''
              }`}
            >
              <div className="form-layout__step-circle">
                {s.num < currentStep ? '✓' : s.num}
              </div>
              <span className="form-layout__step-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="form-layout__sidebar-badge">
          <div className="form-layout__sidebar-badge-icon">✅</div>
          <div>
            <strong>Secure Registration</strong>
            <div className="form-layout__sidebar-badge-sub">
              ✓ Encrypted Information<br />
              ✓ Official Membership 🔒
            </div>
          </div>
        </div>

        <div className="form-layout__sidebar-art" style={{ backgroundImage: 'url(/images/youth_silhouette.png)' }} />
      </aside>

      {/* ─── MAIN FORM ─── */}
      <main className="form-layout__main">
        <div className="form-layout__autosave">
          <span className="form-layout__autosave-dot" />
          Auto Saved <span className="form-layout__autosave-time">Just now</span>
        </div>
        {children}
      </main>

      {/* ─── RIGHT PREVIEW ─── */}
      <aside className="form-layout__preview">
        <div className="form-layout__preview-card">
          <div className="form-layout__preview-header">
            <span>👁️ Live Preview</span>
            <small>This is how your profile will appear.</small>
          </div>

          <div className="form-layout__preview-avatar">
            <img
              src={photo || '/images/avatar_placeholder.png'}
              alt="Preview"
              className="form-layout__preview-avatar-img"
            />
          </div>

          <div className="form-layout__preview-name">{fullName || 'Your Name'}</div>
          <div className="form-layout__preview-id">Member ID: {memberData.membershipId}</div>

          <div className="form-layout__preview-fields">
            <div className="form-layout__preview-field">
              <span className="form-layout__preview-field-icon">📍</span>
              <div>
                <div className="form-layout__preview-field-label">District</div>
                <div className="form-layout__preview-field-val">{memberData.district || 'Not Selected'}</div>
              </div>
            </div>
            <div className="form-layout__preview-field">
              <span className="form-layout__preview-field-icon">💼</span>
              <div>
                <div className="form-layout__preview-field-label">Occupation</div>
                <div className="form-layout__preview-field-val">{memberData.occupation || 'Not Selected'}</div>
              </div>
            </div>
            <div className="form-layout__preview-field">
              <span className="form-layout__preview-field-icon">🎓</span>
              <div>
                <div className="form-layout__preview-field-label">Membership Status</div>
                <div className="form-layout__preview-field-val form-layout__preview-field-val--status">Not Registered</div>
              </div>
            </div>
          </div>

          {/* Mini card preview */}
          <div className="form-layout__preview-minicard">
            <div className="form-layout__preview-minicard-header">
              <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS" style={{ width: 20 }} />
              <span>MNS Digital Card Preview</span>
            </div>
            <div className="form-layout__preview-minicard-body">
              <div className="form-layout__preview-minicard-photo">
                <img
                  src={photo || '/images/avatar_placeholder.png'}
                  alt="card"
                />
              </div>
              <div className="form-layout__preview-minicard-text">
                <strong>महाराष्ट्र नवनिर्माण सेना</strong>
                <small>Digital Member</small>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
