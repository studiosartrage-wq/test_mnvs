interface SaffronHeaderProps {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  compact?: boolean;
}

export default function SaffronHeader({
  title = 'महाराष्ट्र नवनिर्माण सेना',
  subtitle,
  showLogo = true,
  compact = false,
}: SaffronHeaderProps) {
  return (
    <header
      className="saffron-header"
      style={compact ? { padding: '16px 16px 12px' } : undefined}
    >
      <div className="saffron-header__pattern-overlay" style={{ backgroundImage: 'url(/images/youth_silhouette.png)' }}></div>
      {showLogo && (
        <div className="saffron-header__logo">
          <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS Logo" className="saffron-header__logo-img" />
        </div>
      )}
      <div className="saffron-header__content">
        <h1 className="saffron-header__title">{title}</h1>
        {subtitle && (
          <p className="saffron-header__subtitle">{subtitle}</p>
        )}
      </div>
    </header>
  );
}
