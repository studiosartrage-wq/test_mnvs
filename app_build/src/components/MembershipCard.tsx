import { memberData } from '../data/mockData';
import { maharashtraPath } from '../data/maharashtraSVG';
import { usePhoto } from '../PhotoContext';

interface MembershipCardProps {
  large?: boolean;
}

export default function MembershipCard({ large = false }: MembershipCardProps) {
  const fullName = `${memberData.name} ${memberData.middleName} ${memberData.surname}`;
  const { photo } = usePhoto();

  return (
    <div className={`horizontal-id-card ${large ? 'horizontal-id-card--large' : ''}`}>
      {/* ─── LEFT PANEL (SAFFRON) ─── */}
      <div className="horizontal-id-card__left">
        <div className="horizontal-id-card__watermark">
          <svg viewBox="0 0 600 450" xmlns="http://www.w3.org/2000/svg">
            <path d={maharashtraPath} fill="rgba(0,0,0,0.06)" />
          </svg>
        </div>
        
        <div className="horizontal-id-card__logo-box">
          <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS Logo" className="horizontal-id-card__logo" />
        </div>
        
        <div className="horizontal-id-card__party-text">
          <div className="horizontal-id-card__title-mr">महाराष्ट्र नवनिर्माण सेना</div>
          <div className="horizontal-id-card__title-en">Maharashtra Navnirman Sena</div>
        </div>
        
        <div className="horizontal-id-card__tier">
          <span>👑 YOUTH MEMBER</span>
        </div>
      </div>

      {/* ─── RIGHT PANEL (WHITE) ─── */}
      <div className="horizontal-id-card__right">
        <div className="horizontal-id-card__r-header">
          <div className="horizontal-id-card__r-header-left">
            <h1 className="horizontal-id-card__name">{fullName}</h1>
            <p className="horizontal-id-card__id">ID: {memberData.membershipId}</p>
          </div>
          <div className="horizontal-id-card__avatar-box">
            <div className="horizontal-id-card__avatar-ring">
              <img
                src={photo || '/images/avatar_placeholder.png'}
                alt="Member"
                className="horizontal-id-card__avatar-img"
              />
            </div>
          </div>
        </div>

        <div className="horizontal-id-card__grid">
          <div className="horizontal-id-card__chip">
            <div className="horizontal-id-card__chip-icon">🗺️</div>
            <div className="horizontal-id-card__chip-text">
              <span className="horizontal-id-card__chip-label">District</span>
              <span className="horizontal-id-card__chip-val">{memberData.district}</span>
            </div>
          </div>
          <div className="horizontal-id-card__chip">
            <div className="horizontal-id-card__chip-icon">🏛️</div>
            <div className="horizontal-id-card__chip-text">
              <span className="horizontal-id-card__chip-label">Constituency</span>
              <span className="horizontal-id-card__chip-val">{memberData.vidhansabha}</span>
            </div>
          </div>
          <div className="horizontal-id-card__chip">
            <div className="horizontal-id-card__chip-icon">📅</div>
            <div className="horizontal-id-card__chip-text">
              <span className="horizontal-id-card__chip-label">Validity</span>
              <span className="horizontal-id-card__chip-val">{memberData.validFrom}-{memberData.validTo}</span>
            </div>
          </div>
          <div className="horizontal-id-card__chip">
            <div className="horizontal-id-card__chip-icon">📍</div>
            <div className="horizontal-id-card__chip-text">
              <span className="horizontal-id-card__chip-label">Pincode</span>
              <span className="horizontal-id-card__chip-val">{memberData.pinCode}</span>
            </div>
          </div>
        </div>

        <div className="horizontal-id-card__footer">
          <div className="horizontal-id-card__badges">
            <span className="badge-pill">🏅 Top 10,000</span>
            <span className="badge-pill">🚀 First 100 in {memberData.district}</span>
          </div>
          <div className="horizontal-id-card__qr">
             <img src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${memberData.membershipId}`} alt="QR Code" />
          </div>
        </div>
      </div>
    </div>
  );
}
