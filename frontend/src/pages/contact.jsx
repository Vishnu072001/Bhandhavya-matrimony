import React from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {
  const [windowWidth, setWindowWidth] = React.useState(window.innerWidth);
  const [hoveredCard, setHoveredCard] = React.useState(null);

  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Helper function to determine screen size
  const getScreenSize = () => {
    if (windowWidth < 640) return 'mobile';
    if (windowWidth < 768) return 'small';
    if (windowWidth < 1024) return 'tablet';
    return 'desktop';
  };

  const screenSize = getScreenSize();

  const styles = {
    // Main container styles
    page: {
      fontFamily: 'sans-serif',
      color: '#1f2937'
    },
    
    // Hero section styles
    heroSection: {
      position: 'relative',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
      minHeight: screenSize === 'mobile' ? '40vh' : '50vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundImage: "url('/images/contact-hero-bg.jpg')",
      padding: screenSize === 'mobile' ? '20px' : '0'
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor:'rgba(234, 88, 12, 1)'
    },
    heroContent: {
      position: 'relative',
      zIndex: 10,
      textAlign: 'center',
      maxWidth: screenSize === 'mobile' ? '100%' : '672px',
      padding: screenSize === 'mobile' ? '0 16px' : '0 24px'
    },
    heroTitle: {
      fontSize: screenSize === 'mobile' ? '1.75rem' : screenSize === 'tablet' ? '2rem' : '2.25rem',
      fontWeight: 'bold',
      marginBottom: screenSize === 'mobile' ? '12px' : '16px',
      lineHeight: 1.2
    },
    heroSubtitle: {
      fontSize: screenSize === 'mobile' ? '1rem' : '1.125rem',
      lineHeight: 1.5
    },

    // Main content styles
    mainContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: screenSize === 'mobile' ? '40px 16px' : '64px 24px'
    },

    // Section header styles
    sectionHeader: {
      textAlign: 'center',
      marginBottom: screenSize === 'mobile' ? '32px' : '40px'
    },
    sectionTitle: {
      fontSize: screenSize === 'mobile' ? '1.5rem' : '1.875rem',
      fontWeight: 'bold',
      color: '#7c3aed',
      marginBottom: '8px'
    },
    sectionSubtitle: {
      color: '#6b7280',
      fontSize: screenSize === 'mobile' ? '0.9rem' : '1rem'
    },

    // Grid styles - Responsive grid columns
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 
        screenSize === 'mobile' ? 'repeat(1, 1fr)' :
        screenSize === 'tablet' ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
      gap: screenSize === 'mobile' ? '24px' : '32px'
    },

    // Card styles
    card: (isHovered) => ({
      padding: screenSize === 'mobile' ? '20px' : '24px',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: isHovered 
        ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      textAlign: screenSize === 'mobile' ? 'center' : 'left'
    }),
    cardIcon: {
      fontSize: screenSize === 'mobile' ? '2rem' : '2.25rem',
      marginBottom: screenSize === 'mobile' ? '8px' : '12px'
    },
    cardTitle: {
      fontSize: screenSize === 'mobile' ? '1.125rem' : '1.25rem',
      fontWeight: 600,
      marginBottom: '8px'
    },
    cardText: {
      fontSize: screenSize === 'mobile' ? '0.875rem' : '1rem',
      lineHeight: 1.5,
      marginBottom: '4px'
    },

    // Link styles
    link: {
      color: '#9333ea',
      textDecoration: 'none',
      fontSize: screenSize === 'mobile' ? '0.875rem' : '1rem'
    },

    // Small text styles
    smallText: {
      color: '#6b7280',
      fontSize: screenSize === 'mobile' ? '0.75rem' : '0.875rem',
      marginTop: '8px'
    },

    // Map section styles
    mapContainer: {
      display: 'flex',
      flexDirection: screenSize === 'mobile' ? 'column' : 'row',
      gap: screenSize === 'mobile' ? '24px' : '40px',
      alignItems: 'flex-start'
    },
    mapColumn: {
      flex: 1,
      width: screenSize === 'mobile' ? '100%' : 'auto'
    },
    mapIframe: {
      borderRadius: '12px',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      minHeight: screenSize === 'mobile' ? '300px' : '400px'
    },
    officeTitle: {
      fontSize: screenSize === 'mobile' ? '1.25rem' : '1.5rem',
      fontWeight: 600,
      marginBottom: screenSize === 'mobile' ? '8px' : '12px',
      color: '#7c3aed'
    },
    officeAddress: {
      marginBottom: screenSize === 'mobile' ? '12px' : '16px',
      color: '#374151',
      fontSize: screenSize === 'mobile' ? '0.9rem' : '1rem',
      lineHeight: 1.5
    },
    directionsButton: {
      display: 'inline-block',
      padding: screenSize === 'mobile' ? '10px 20px' : '12px 24px',
      backgroundColor: '#f97316',
      color: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      textDecoration: 'none',
      transition: 'background-color 0.3s ease',
      fontSize: screenSize === 'mobile' ? '0.875rem' : '1rem',
      textAlign: 'center',
      width: screenSize === 'mobile' ? '100%' : 'auto'
    }
  };

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.heroOverlay}></div>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Get in Touch</h1>
          <p style={styles.heroSubtitle}>
            We're here to help you find your perfect match. Reach out with any questions or concerns.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div style={styles.mainContainer}>
        {/* Contact Info Section */}
        <div style={{ marginBottom: screenSize === 'mobile' ? '48px' : '64px' }}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Contact Information</h2>
            <p style={styles.sectionSubtitle}>Feel free to reach out to us through any of the following methods</p>
          </div>

          <div style={styles.gridContainer}>
            {/* Address Card */}
            <div 
              style={styles.card(hoveredCard === 'address')}
              onMouseEnter={() => setHoveredCard('address')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.cardIcon}>🏢</div>
              <h3 style={styles.cardTitle}>Office Address</h3>
              <p style={styles.cardText}>#1273, 9th Main, 11th 'B' Cross</p>
              <p style={styles.cardText}>West of Chord Road, 2nd Stage</p>
              <p style={styles.cardText}>Mahalaxmipuram, Nagapura</p>
              <p style={styles.cardText}>Bengaluru - 560086</p>
            </div>

            {/* Phone Card */}
            <div 
              style={styles.card(hoveredCard === 'phone')}
              onMouseEnter={() => setHoveredCard('phone')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.cardIcon}>📞</div>
              <h3 style={styles.cardTitle}>Phone Numbers</h3>
              <p style={styles.cardText}>
                <a 
                  href="tel:+916363686071" 
                  style={styles.link}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  +91 6363686071
                </a>
              </p>
              <p style={styles.cardText}>
                <a 
                  href="tel:+919482475666" 
                  style={styles.link}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  +91 9482475666
                </a>
              </p>
              <p style={styles.smallText}>Mon – Sun: 9:00 AM – 8:00 PM</p>
            </div>

            {/* Email Card */}
            <div 
              style={styles.card(hoveredCard === 'email')}
              onMouseEnter={() => setHoveredCard('email')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.cardIcon}>✉️</div>
              <h3 style={styles.cardTitle}>Email Address</h3>
              <p style={styles.cardText}>
                <a 
                  href="mailto:info@bhandhavyamatrimony.com" 
                  style={styles.link}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  info@bhandhavyamatrimony.com
                </a>
              </p>
              <p style={styles.cardText}>
                <a 
                  href="mailto:support@bhandhavyamatrimony.com" 
                  style={styles.link}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  support@bhandhavyamatrimony.com
                </a>
              </p>
            </div>

            {/* Office Hours Card */}
            <div 
              style={styles.card(hoveredCard === 'hours')}
              onMouseEnter={() => setHoveredCard('hours')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.cardIcon}>🕒</div>
              <h3 style={styles.cardTitle}>Office Hours</h3>
              <p style={styles.cardText}>Monday – Saturday: 9:00 AM – 8:00 PM</p>
              <p style={styles.cardText}>Sunday: 10:00 AM – 6:00 PM</p>
              <p style={styles.cardText}>Holidays: 10:00 AM – 4:00 PM</p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Find Our Office</h2>
            <p style={styles.sectionSubtitle}>Visit us at our Bengaluru location</p>
          </div>

          <div style={styles.mapContainer}>
            <div style={styles.mapColumn}>
              <iframe
                title="Office Location"
                src="https://maps.google.com/maps?q=1273+9th+Main+11th+B+Cross+West+of+Chord+Road+2nd+Stage+Mahalaxmipuram+Nagapura+Bengaluru+560086&output=embed"
                width="100%"
                height={screenSize === 'mobile' ? "300" : "400"}
                style={styles.mapIframe}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
            <div style={styles.mapColumn}>
              <h3 style={styles.officeTitle}>Bandhavya Matrimony Office</h3>
              <p style={styles.officeAddress}>
                #1273, 9th Main, 11th 'B' Cross, West of Chord Road, 2nd Stage, Mahalaxmipuram, Nagapura, Bengaluru - 560086
              </p>
              <a
                href="https://maps.google.com/?q=1273+9th+Main+11th+B+Cross+West+of+Chord+Road+2nd+Stage+Mahalaxmipuram+Nagapura+Bengaluru+560086"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.directionsButton}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#ea580c'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#f97316'}
              >
                📍 Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;