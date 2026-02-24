import { navigationData } from '../data/tourData';
import PropTypes from 'prop-types';

const BottomNav = ({ onNavigate, visible = true }) => {
  const handleNavClick = (key) => {
    const navItem = navigationData[key];
    if (Array.isArray(navItem) && navItem.length === 2) {
      const [video, targetNode] = navItem;
      onNavigate(targetNode, video);
    } else if (key === "Unit Search") {
      // Handle unit search - open apartment overlay
      // This will be handled by parent component
      onNavigate('open_floor_plan');
    }
  };

  return (
    <div className={`bottom-nav ${visible ? 'visible' : 'hidden'}`} id="bottom-nav">
      {Object.keys(navigationData).map((key) => (
        <div key={key} className="nav-item">
          <button className="nav-button" onClick={() => handleNavClick(key)}>
            <span>{key}</span>
          </button>
        </div>
      ))}
    </div>
  );
};

BottomNav.propTypes = {
  onNavigate: PropTypes.func.isRequired,
  visible: PropTypes.bool,
};

export default BottomNav;
