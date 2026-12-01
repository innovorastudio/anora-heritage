import './SectionHeader.css';

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = 'left',
  light = false,
  className = '',
}) {
  return (
    <div
      className={`section-header ${
        align === 'center' ? 'section-header--center' : ''
      } ${className}`.trim()}
    >
      {eyebrow && (
        <span className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2 className="section-header__title">{title}</h2>
      <div className="section-header__rule" aria-hidden="true" />
      {lead && <p className="section-header__lead">{lead}</p>}
    </div>
  );
}
