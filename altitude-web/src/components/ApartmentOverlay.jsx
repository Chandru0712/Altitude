import { useState } from 'react';
import { apartmentData } from '../data/tourData';
import PropTypes from 'prop-types';

const ApartmentOverlay = ({ isOpen, onClose }) => {
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  if (!isOpen) return null;

  const handleBookNow = (apartment) => {
    setSelectedApartment(apartment);
    setShowBookingModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', { ...formData, apartment: selectedApartment });
    alert(`Booking request submitted for ${selectedApartment.unit}!`);
    setShowBookingModal(false);
    setFormData({ name: '', email: '', phone: '' });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <div id="apartment-selection-overlay" style={{ display: 'block' }}>
        <div className="overlay-content">
          <div className="apartment-listings">
            <div className="apartment-header">
              <div className="header-floor">FLOOR</div>
              <div className="header-unit">UNITS</div>
              <div className="header-sqft">SQFT</div>
              <div className="header-status">STATUS</div>
            </div>

            {apartmentData.map((floorData, idx) => (
              <div key={idx} className="apartment-group">
                <div className="floor-name-column">
                  <div className="floor-name">{floorData.floor}</div>
                </div>
                <div className="floor-apartments">
                  {floorData.apartments.map((apt, aptIdx) => (
                    <div key={aptIdx} className="apartment-item">
                      <div className="apt-units">
                        {apt.unit}<br />{apt.type}
                      </div>
                      <div className="apt-sqft">{apt.sqft}</div>
                      <div className={`apt-availability ${apt.available ? 'available' : 'not-available'}`}>
                        {apt.available ? (
                          <button 
                            className="apt-status-btn book-now-btn"
                            onClick={() => handleBookNow(apt)}
                          >
                            BOOK NOW
                          </button>
                        ) : (
                          <button className="apt-status-btn sold-btn" disabled>
                            SOLD
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="floor-plan-container">
            <h2>APARTMENT PLAN</h2>
            <div className="floor-plan-image">
              <img src="/floorplan-placeholder.png" alt="Floor Plan" id="floor-plan-image" />
            </div>
          </div>

          <button id="toggle-apartment-ui" className="toggle-ui-btn" onClick={onClose}>
            <i className="fa-solid fa-times"></i>
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="booking-modal active">
          <div className="booking-modal-content">
            <span className="close-modal" onClick={() => setShowBookingModal(false)}>
              &times;
            </span>
            <h2>Book {selectedApartment?.unit}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone:</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type="submit" className="submit-btn">Submit</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

ApartmentOverlay.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ApartmentOverlay;
