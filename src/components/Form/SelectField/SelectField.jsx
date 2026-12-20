import { useId } from 'react';
import './SelectField.css';

const normalizeOption = (option) =>
  typeof option === 'object' && option !== null ? option : { label: option, value: option };

const SelectField = ({ label, ariaLabel, placeholder, options = [], value, onChange }) => {
  const id = useId();
  const normalized = options.map(normalizeOption);
  const selectedIndex = normalized.findIndex((option) => option.value === value);

  return (
    <div className="select-field">
      {label && <label htmlFor={id} className="label">{label}</label>}
      <select
        id={id}
        aria-label={ariaLabel}
        value={selectedIndex < 0 ? '' : selectedIndex}
        onChange={(event) => onChange?.(normalized[Number(event.target.value)].value)}
      >
        <option value="" disabled>{value != null && selectedIndex < 0 ? value : placeholder}</option>
        {normalized.map((option, index) => (
          <option key={index} value={index}>{option.label}</option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
