import React from 'react';
import './Aboutus.css'; // Specific styles for this section
import { Fade, Slide } from 'react-awesome-reveal'; // For scroll reveal effects
import Header from '../components/Header'; // Assuming you have a Header component
import Footer from '../components/Footer'; // Assuming you have a Footer component
import TestimonialCard from '../components/Testimonials'; // Assuming you have a TestimonialCard component
import { Users, Briefcase, Building } from 'lucide-react'; // Importing icons
function Aboutus() {
  return (
    <>
    <Header />
    <section className="about-us-section container">
      {/* Our Path to Progress and Growth - Main Heading & Intro */}
      <div className="about-header">
        <Slide triggerOnce={true} direction="left" duration={800}>
          <h2 className="section-title">Our Path to Progress and Growth</h2>
        </Slide>
        <Fade triggerOnce={true} delay={400} duration={1000}>
          <p className="intro-text">
            Join us as we continue our journey of innovation and development.
            Our commitment to progress and growth drives us to create impactful
            solutions that shape the future of our industry.
          </p>
        </Fade>
      </div>

      {/* Visuals from "Our path to progress and growth" */}
      <div className="about-images-grid">
        <Fade triggerOnce={true} delay={600} duration={1000} direction="up">
          <div className="image-card">
            <img src={process.env.PUBLIC_URL + '/images/Team.jpg'} alt="Team working" />
          </div>
        </Fade>
        <Fade triggerOnce={true} delay={800} duration={1000} direction="up">
          <div className="image-card">
            <img src={process.env.PUBLIC_URL + '/images/Collab.jpg'} alt="Collaboration" />
          </div>
        </Fade>
        <Fade triggerOnce={true} delay={1000} duration={1000} direction="up">
          <div className="image-card">
            <img src={process.env.PUBLIC_URL + '/images/Meeting.jpg'} alt="Business meeting" />
          </div>
        </Fade>
        <Fade triggerOnce={true} delay={1200} duration={1000} direction="up">
          <div className="image-card">
            <img src={process.env.PUBLIC_URL + '/images/Creative.jpg'} alt="Creative work" />
          </div>
        </Fade>
      </div>

      {/* Core Mission & Vision & Values - Combined */}
      <div className="mission-vision-section">
        <div className="mission-content">
          <Fade triggerOnce={true} delay={300} duration={900} direction="up">
            <h3>Our Core Mission</h3>
            <p>
              At the heart of everything we do is a commitment to excellence,
              innovation, and integrity. Our core mission is to deliver
              exceptional value to our customers while driving sustainable
              growth and making a positive impact on the world.
            </p>
            <ul className="mission-list">
              <li>Deliver exceptional value to our customers.</li>
              <li>Drive innovation and continuous improvement.</li>
              <li>Foster a culture of integrity and transparency.</li>
              <li>Promote sustainable practices and growth.</li>
            </ul>
          </Fade>
        </div>

        <div className="vision-content">
          <Fade triggerOnce={true} delay={500} duration={900} direction="up">
            <h3>Vision & values</h3>
            <p>
              Our vision is to lead purposefully, inspiring innovation and
              excellence in everything we do. Guided by our core values, we
              strive to create a positive impact on our industry, our
              customers, and the world.
            </p>
            <ul className="vision-list">
              <li>Lead with innovation and excellence.</li>
              <li>Empower communities for a sustainable future.</li>
              <li>Revolutionize our industry with technology.</li>
              <li>Inspire change and drive progress.</li>
              <li>Improve lives and shape a better tomorrow.</li>
            </ul>
          </Fade>
        </div>
      </div>
    
    </section>
    <section className="stats">
        <Fade triggerOnce={true} delay={300} duration={900} direction="up">
        <div>
            <div>
                    <div>
                        <Briefcase />
                    </div>
                    <h3>10,000+</h3>
                <p>Active Job Listings</p>
            </div>
            <div>
                    <div>
                        <Building />
                    </div>
                    <h3>5,000+</h3>
                    <p>Trusted Companies</p>
            </div>
            <div>
                    <div>
                        <Users />
                    </div>
                    <h3>100,000+</h3>
                    <p>Job Seekers</p>
            </div>
        </div>
        </Fade>
    </section>
    <section className="container" style={{paddingBottom: '64px', marginInline: '100px'}}>
        <Fade triggerOnce={true} delay={1500} duration={1000} direction="up">
        <TestimonialCard
          name="Jacqueline Miller"
          title="Product designer"
          quote="After years in finance, Michael sought a more fulfilling career. Through our platform, he became a healthcare administrator at HealthCare Plus. Now, he makes a meaningful impact every day, ensuring patients receive the best care and improving operational efficiency in the healthcare sector."
          image={process.env.PUBLIC_URL + '/images/jacq.jpeg'} // Make sure you have this image
          stars={5}
        />
        </Fade>
    </section>
    <section className="call-to-action-section container">
      <Slide triggerOnce={true} direction="up" duration={1000}>
        <div className="cta-content">
          <div className="cta-text">
            <h2>Begin your new journey with us.</h2>
            <p>
              We value your input and continuously strive to improve our platform based on users.
            </p>
          </div>
          <button className="cta-button" onClick={() => window.location.href = '/jobs'}>
            Explore jobs
          </button>
        </div>
      </Slide>
    </section>
    <Footer />
    </>
  );
}

export default Aboutus;