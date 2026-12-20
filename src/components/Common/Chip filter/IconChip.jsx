import './Chipfiltering.css';

const IconChip = ({ label, icon, active, onClick }) => {
  return (
    <button
      type="button"
      className={`icon-chip ${active ? 'active-chip' : ''}`}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
    >
      <i aria-hidden="true" className={`chip-icon fa-solid ${icon} ${active ? 'active-icon' : ''}`}></i>
      <span className="chip-label">{label}</span>
    </button>
  );
};

export default IconChip;
