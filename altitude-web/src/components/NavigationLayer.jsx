import PropTypes from 'prop-types';

const NavigationLayer = ({ buttonConfig, onNavigate }) => {
  if (!buttonConfig) return null;

  const handleButtonClick = (config) => {
    if (config.to_object) {
      onNavigate(config.to_object, config.video_transistion);
    }
  };

  const renderButton = (key, config) => {
    if (config.type === 'icon') {
      return (
        <button
          key={key}
          className="dynamic-button"
          onClick={() => handleButtonClick(config)}
          style={{ ...parseStyle(config.style) }}
        >
          <i className={config.iconClass}></i>
        </button>
      );
    }

    if (config.type === 'text') {
      return (
        <button
          key={key}
          className="dynamic-button"
          onClick={() => handleButtonClick(config)}
          style={{
            ...parseStyle(config.style),
            width: config.button_width || 'auto',
            height: config.button_height || 'auto',
          }}
        >
          {config.inner_text}
        </button>
      );
    }

    if (config.type === 'dropdown') {
      return (
        <div key={key} className="dynamic-dropdown">
          <button className="dynamic-button dropdown-button">
            <i className={config.iconClass}></i>
          </button>
          <div className="dropdown-content">
            {config.options?.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleButtonClick(option)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  const parseStyle = (styleString) => {
    if (!styleString) return {};
    const styles = {};
    styleString.split(';').forEach(rule => {
      const [key, value] = rule.split(':').map(s => s.trim());
      if (key && value) {
        const camelKey = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
        styles[camelKey] = value;
      }
    });
    return styles;
  };

  return (
    <div id="dynamic-buttons-container">
      {Object.entries(buttonConfig).map(([key, config]) => 
        renderButton(key, config)
      )}
    </div>
  );
};

NavigationLayer.propTypes = {
  buttonConfig: PropTypes.object,
  onNavigate: PropTypes.func.isRequired,
};

export default NavigationLayer;
