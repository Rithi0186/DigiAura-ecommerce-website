import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../index.css';

import imgPoster1 from '../assets/freel copy/poster1.png';
import imgWebsite from '../assets/freel copy/boutique_website.jpg';
import imgLogo from '../assets/freel copy/logo 2.png';
import digiauraLogo from '../assets/digi_clean.png';

function Home() {
  const location = useLocation();

  useEffect(() => {
    // Handle anchor links when returning to home page from another page
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    service: '',
    description: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const { name, businessName, email, phone, service, description } = formData;
    
    if (!name || !email || !description) {
      alert("Please fill in the required fields (Name, Email, Project details).");
      return;
    }

    const whatsappNumber = "919345839889";
    const text = `Hello DigiAura!
    
*New Inquiry details:*
Name: ${name}
Business Name: ${businessName || 'N/A'}
Email: ${email}
Phone: ${phone}
Interested In: ${service || 'Not specified'}
Project Details: ${description}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="eyebrow hero-anim hero-anim-1">Digital Services for Small Businesses</span>
            <h1 className="hero-anim hero-anim-2">YOU RUN THE BUSINESS.<br/>WE'LL HANDLE THE DIGITAL SIDE.</h1>
            <p className="hero-anim hero-anim-3">Websites, Google Business and promotional content to help your business get online, get found and get noticed.</p>
            <div className="hero-btns hero-anim hero-anim-4">
              <a href="#contact" className="btn btn-primary">Start a project &rarr;</a>
              <a href="/testimonials" className="btn btn-secondary">See our work &rarr;</a>
            </div>
            <div className="hero-service-line hero-anim hero-anim-6">
              <span>WEBSITES</span>
              <span className="hero-service-dot">&middot;</span>
              <span>GOOGLE BUSINESS</span>
              <span className="hero-service-dot">&middot;</span>
              <span>DESIGN</span>
              <span className="hero-service-dot">&middot;</span>
              <span>VIDEO</span>
            </div>
          </div>
          <div className="hero-visual hero-anim hero-anim-7">
            <div className="hero-collage">
              <div className="hero-collage-primary">
                <img src={imgWebsite} alt="Website Design — DigiAura Portfolio" />
                <div className="hero-collage-label">01 / WEBSITE DESIGN</div>
              </div>
              <div className="hero-collage-secondary">
                <img src={imgPoster1} alt="Promotional Poster — DigiAura Portfolio" />
                <div className="hero-collage-label">02 / PROMOTIONAL</div>
              </div>
              <div className="hero-collage-tertiary">
                <img src={imgLogo} alt="Logo Design — DigiAura Portfolio" />
                <div className="hero-collage-label">03 / BRANDING</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services section-padding">
        <div className="container">
          <div className="section-header">
            <h2>WHAT WE DO</h2>
            <p>Simple digital solutions for businesses that want to grow.</p>
          </div>
          <div className="services-list">
            <div className="service-row">
                <div className="service-number">01</div>
                <div className="service-title">
                    <h3>GET ONLINE</h3>
                    <span className="eyebrow" style={{color: 'var(--color-muted)'}}>WEBSITES</span>
                </div>
                <div className="service-desc">
                    <p>Professional websites that help customers understand your business, explore your services and contact you easily.</p>
                    <ul>
                        <li>Business websites</li>
                        <li>Landing pages</li>
                        <li>Mobile-responsive websites</li>
                        <li>WhatsApp integration</li>
                        <li>Google Maps integration</li>
                        <li>Basic SEO setup</li>
                    </ul>
                </div>
                <div className="service-cta">
                    <a href="#contact">Build my website &rarr;</a>
                </div>
            </div>

            <div className="service-row">
                <div className="service-number">02</div>
                <div className="service-title">
                    <h3>GET FOUND</h3>
                    <span className="eyebrow" style={{color: 'var(--color-muted)'}}>GOOGLE BUSINESS</span>
                </div>
                <div className="service-desc">
                    <p>Help customers discover your business on Google and Maps with a professional Business Profile.</p>
                    <ul>
                        <li>Google Business Profile setup</li>
                        <li>Business information & Location</li>
                        <li>Photos & Services</li>
                        <li>Profile optimization</li>
                    </ul>
                </div>
                <div className="service-cta">
                    <a href="#contact">Get on Google &rarr;</a>
                </div>
            </div>

            <div className="service-row">
                <div className="service-number">03</div>
                <div className="service-title">
                    <h3>GET NOTICED</h3>
                    <span className="eyebrow" style={{color: 'var(--color-muted)'}}>PROMOTIONAL CONTENT</span>
                </div>
                <div className="service-desc">
                    <p>Creative content that helps your business look active, professional and worth noticing.</p>
                    <ul>
                        <li>Promotional & Offer posters</li>
                        <li>Instagram posts & Reels</li>
                        <li>Thumbnails</li>
                        <li>Promotional videos</li>
                        <li>Social media creatives</li>
                    </ul>
                </div>
                <div className="service-cta">
                    <a href="#contact">Promote my business &rarr;</a>
                </div>
            </div>
          </div>

          <div className="launch-package">
             <div className="launch-content">
                <h3>DIGITAL BUSINESS LAUNCH</h3>
                <p>Everything you need to take your business online.</p>
                <div className="launch-features">Website + Google Business Profile + Promotional Creative</div>
             </div>
             <div className="launch-cta">
                <a href="#contact" className="btn btn-primary">Let's get started &rarr;</a>
             </div>
          </div>
        </div>
      </section>

      {/* Value Prop & Process Section */}
      <section id="about" className="about section-padding">
        <div className="container">
          <div className="section-header">
            <h2>SIMPLE DIGITAL SOLUTIONS.<br/>NO COMPLICATED JARGON.</h2>
          </div>
          <div className="value-prop-grid">
            <div className="value-list">
                <div className="value-item">
                    <div className="value-num">01</div>
                    <div className="value-content">
                        <h4>BUILT FOR SMALL BUSINESSES</h4>
                        <p>We focus on practical digital solutions rather than unnecessary features.</p>
                    </div>
                </div>
                <div className="value-item">
                    <div className="value-num">02</div>
                    <div className="value-content">
                        <h4>CLEAR COMMUNICATION</h4>
                        <p>You know what is being created and what you are getting.</p>
                    </div>
                </div>
                <div className="value-item">
                    <div className="value-num">03</div>
                    <div className="value-content">
                        <h4>AFFORDABLE</h4>
                        <p>Professional digital work without agency-level complexity.</p>
                    </div>
                </div>
            </div>
            <div className="value-list">
                <div className="value-item">
                    <div className="value-num">04</div>
                    <div className="value-content">
                        <h4>PERSONAL SUPPORT</h4>
                        <p>You work directly with the person building your project.</p>
                    </div>
                </div>
                <div className="value-item">
                    <div className="value-num">05</div>
                    <div className="value-content">
                        <h4>REVISION-FRIENDLY</h4>
                        <p>We refine the work based on your feedback.</p>
                    </div>
                </div>
            </div>
          </div>

          <div className="process-grid">
            <div className="process-step">
                <span className="eyebrow">HOW IT WORKS</span>
                <h4>01. TELL US WHAT YOU NEED</h4>
                <p>Share your business and what you want to achieve.</p>
            </div>
            <div className="process-step">
                <span className="eyebrow" style={{visibility: 'hidden'}}>STEPS</span>
                <h4>02. GET A PREVIEW</h4>
                <p>We create the first version.</p>
            </div>
            <div className="process-step">
                <span className="eyebrow" style={{visibility: 'hidden'}}>STEPS</span>
                <h4>03. REFINE</h4>
                <p>Share your feedback and request changes.</p>
            </div>
            <div className="process-step">
                <span className="eyebrow" style={{visibility: 'hidden'}}>STEPS</span>
                <h4>04. DELIVER</h4>
                <p>Receive the final website, design or content.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact section-padding bg-surface">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info">
              <div className="contact-header">
                <h2>READY TO TAKE YOUR BUSINESS ONLINE?</h2>
                <p>Tell us what you're working on. We'll figure out the right digital solution for your business.</p>
              </div>
              
              <div className="contact-methods">
                <a href="https://wa.me/919345839889" target="_blank" rel="noreferrer" className="contact-method">
                  <i className="fab fa-whatsapp"></i> Talk to us on WhatsApp &rarr;
                </a>
                <a href="https://www.instagram.com/madeby_digiaura.in/" target="_blank" rel="noreferrer" className="contact-method">
                  <i className="fab fa-instagram"></i> Follow us on Instagram &rarr;
                </a>
                <a href="mailto:tmaincharacter01@gmail.com" className="contact-method">
                  <i className="fas fa-envelope"></i> Send an enquiry &rarr;
                </a>
              </div>
            </div>
            <div className="contact-form-container">
                <form className="form-row contact-form" onSubmit={handleWhatsAppSubmit}>
                  <div className="form-group mb-3 col-half">
                    <label>Name</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Your Name" 
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group mb-3 col-half">
                    <label>Business Name</label>
                    <input 
                      type="text" 
                      name="businessName"
                      placeholder="Your Business Name"
                      value={formData.businessName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group mb-3 col-half">
                    <label>Phone / WhatsApp</label>
                    <input 
                      type="text" 
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group mb-3 col-half">
                    <label>Email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Email Address" 
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group mb-3 col-full">
                    <label>What do you need?</label>
                    <select name="service" value={formData.service} onChange={handleInputChange}>
                        <option value="">Select a service...</option>
                        <option value="Website">Website</option>
                        <option value="Google Business Profile">Google Business Profile</option>
                        <option value="Poster / Social Media Design">Poster / Social Media Design</option>
                        <option value="Promotional Video">Promotional Video</option>
                        <option value="Logo / Branding">Logo / Branding</option>
                        <option value="Complete Digital Setup">Complete Digital Setup</option>
                        <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group mb-4 col-full">
                    <label>Project Details</label>
                    <textarea 
                      name="description"
                      placeholder="Tell us about your project..." 
                      rows="4" 
                      required
                      value={formData.description}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>
                  <div className="form-group mb-0 col-full">
                    <button type="submit" className="btn btn-primary btn-block">
                      Talk to us on WhatsApp &rarr;
                    </button>
                  </div>
                </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
