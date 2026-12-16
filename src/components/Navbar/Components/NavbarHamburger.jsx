import { FaBars, FaXmark } from 'react-icons/fa6';
import '../Navbar.css';

const NavbarHamburger = ({ isOpen, setIsOpen }) => {
  return (
    <button type="button" className="hamburger-btn" aria-label="Navigatie" aria-expanded={isOpen}
      onClick={() => setIsOpen(!isOpen)}>
      {isOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
    </button>
  );
};

export default NavbarHamburger;
