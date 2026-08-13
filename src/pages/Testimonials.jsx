import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../index.css';

import imgGoogleService from '../assets/freel copy/google service.png';
import imgPoster1 from '../assets/freel copy/poster1.png';
import imgPoster2 from '../assets/freel copy/poster2.png';
import imgPoster3 from '../assets/freel copy/poster3.png';
import imgResumeTemp from '../assets/freel copy/resumetemp.png';
import imgThumbnail1 from '../assets/freel copy/thumbnail1.png';
import imgThumbnail2 from '../assets/freel copy/thumbnail2.png';
import imgLogo1 from '../assets/freel copy/logo1.jpeg';
import imgLogo2 from '../assets/freel copy/logo 2.png';
import imgBoutiqueWebsite from '../assets/freel copy/boutique_website.jpg';
import imgContentWriting from '../assets/freel copy/content_writing.jpg';

const portfolioData = [
  {
    id: 1,
    title: 'Boutique eCommerce Website',
    desc: 'A fully functional, elegant eCommerce website for a velvet boutique.',
    link: 'https://velvet-botique.vercel.app/',
    type: 'website',
    image: imgBoutiqueWebsite,
    category: 'WEBSITE',
    orientation: 'portrait',
    span: 4
  },
  {
    id: 2,
    title: 'Event Poster Design',
    desc: 'Modern, high-impact poster design for marketing events.',
    link: null,
    type: 'poster',
    image: imgPoster1,
    category: 'PROMOTIONAL DESIGN',
    orientation: 'portrait',
    span: 4
  },
  {
    id: 10,
    title: 'Tech Startup Logo',
    desc: 'Modern and memorable logo design for a technology startup.',
    link: null,
    type: 'logo',
    image: imgLogo1,
    category: 'BRANDING',
    orientation: 'portrait',
    span: 4
  },
  {
    id: 8,
    title: 'Google Business Profile Setup',
    desc: 'Helping a local cafe rank on Google Maps with an optimized profile.',
    link: null,
    type: 'google',
    image: imgGoogleService,
    category: 'GOOGLE VISIBILITY',
    orientation: 'portrait',
    span: 4
  },
  {
    id: 3,
    title: 'Sale Poster Design',
    desc: 'Attractive promotional poster for retail discounts and sales.',
    link: null,
    type: 'poster',
    image: imgPoster2,
    category: 'PROMOTIONAL DESIGN',
    orientation: 'portrait',
    span: 4
  },
  {
    id: 4,
    title: 'Creative Poster Design',
    desc: 'Artistic poster design tailored for creative agencies.',
    link: null,
    type: 'poster',
    image: imgPoster3,
    category: 'PROMOTIONAL DESIGN',
    orientation: 'portrait',
    span: 4
  },
  {
    id: 7,
    title: 'Student Resume Template',
    desc: 'Clean, ATS-friendly resume template for college students.',
    link: null,
    type: 'resume',
    image: imgResumeTemp,
    category: 'OTHER',
    orientation: 'portrait',
    span: 4
  },
  {
    id: 5,
    title: 'YouTube Thumbnail',
    desc: 'High click-through-rate (CTR) thumbnail design for video content.',
    link: null,
    type: 'thumbnail',
    image: imgThumbnail1,
    category: 'PROMOTIONAL DESIGN',
    orientation: 'landscape',
    span: 8
  },
  {
    id: 11,
    title: 'Minimalist Brand Logo',
    desc: 'Clean and elegant logo design tailored to represent core brand values.',
    link: null,
    type: 'logo',
    image: imgLogo2,
    category: 'BRANDING',
    orientation: 'landscape',
    span: 6
  },
  {
    id: 6,
    title: 'Creative Thumbnail',
    desc: 'High click-through-rate (CTR) thumbnail design for a creative video.',
    link: null,
    type: 'thumbnail',
    image: imgThumbnail2,
    category: 'PROMOTIONAL DESIGN',
    orientation: 'landscape',
    span: 6
  },
  {
    id: 9,
    title: 'Content Writing Samples',
    desc: 'Professional copywriting for social media, promotions, and product descriptions.',
    link: null,
    type: 'content',
    image: imgContentWriting,
    category: 'CONTENT WRITING',
    orientation: 'landscape',
    span: 12,
    contentBlocks: [
      {
        title: 'Café Instagram Caption – New Cold Coffee',
        text: 'Meet your new favorite chill partner.\nOur freshly brewed Cold Coffee is smooth, creamy, and perfectly sweet — made to refresh every sip.\nDrop in today, take a break, and sip happiness.\n\n#ColdCoffee #CafeVibes #ChillTime'
      },
      {
        title: 'Gym Promotional Paragraph',
        text: 'Your fitness journey starts here.\nOur gym is built for beginners and pros who want real results. With expert trainers, modern equipment, and a motivating environment, we help you stay consistent and confident. Join today and take the first step towards a stronger, healthier you.'
      },
      {
        title: 'Tuition Centre Poster Text – Admissions Open',
        text: 'Admissions Open!\n\nGive your child the support they need to succeed.\nExperienced teachers | Small batches | Personal attention | Regular tests\n\nEnroll now and build a strong academic foundation for a brighter future.'
      }
    ]
  }
];

function Testimonials() {
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    // Scroll to top when visiting the page
    window.scrollTo(0, 0);
  }, []);

  const openModal = (data) => {
    setModalData(data);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalData(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <Navbar />

      {/* Portfolio / Testimonial Section */}
      <section className="portfolio section-padding bg-surface" style={{ minHeight: '100vh', paddingTop: '40px' }}>
        <div className="container">
          <div className="section-header">
            <h2>TESTIMONIALS & SELECTED WORK</h2>
            <p>A collection of our digital solutions and creative work.</p>
          </div>
          <div className="portfolio-grid">
            {portfolioData.map((item, index) => (
              <div 
                key={item.id} 
                className={`portfolio-item span-${item.span}`}
                onClick={() => openModal(item)}
              >
                <div className={`portfolio-img-wrapper ${item.orientation}`}>
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="portfolio-img" />
                  ) : (
                    <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', color: 'var(--color-muted)', background: 'var(--color-bg)'}}>
                        <i className={item.iconClass || "fas fa-image"}></i>
                    </div>
                  )}
                </div>
                <div className="portfolio-meta">
                  <div>
                    <div className="portfolio-title">{item.title}</div>
                    <div className="portfolio-cat">{item.category}</div>
                  </div>
                  <div className="portfolio-num">{String(index + 1).padStart(2, '0')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for Portfolio Preview */}
      <div className={`modal ${modalData ? 'show' : ''}`} onClick={(e) => {
        if (e.target.className.includes('modal')) closeModal();
      }}>
        {modalData && (
          <div className="modal-content">
            <span className="close-modal" onClick={closeModal}>&times;</span>
            <div className="modal-header">
                <span className="modal-meta">
                    {String(portfolioData.findIndex(p => p.id === modalData.id) + 1).padStart(2, '0')} / {modalData.category}
                </span>
                <h3>{modalData.title}</h3>
            </div>

            <div className="modal-body">
              {(!modalData.contentBlocks || modalData.image || modalData.iconClass) && (
                <div className="modal-image-placeholder">
                  {modalData.image ? (
                    <img src={modalData.image} alt={modalData.title} className="modal-cover" />
                  ) : (
                    <i className={modalData.iconClass} style={{fontSize: '4rem', color: 'var(--color-muted)'}}></i>
                  )}
                </div>
              )}
              
              <div className="modal-body-text">
                <p>{modalData.desc}</p>
              </div>

              {modalData.contentBlocks && (
                <div style={{ textAlign: 'left', marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {modalData.contentBlocks.map((block, index) => (
                    <div key={index} style={{ padding: '20px', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '4px' }}>
                      <h4 style={{ marginBottom: '10px', color: 'var(--color-text)', fontSize: '1rem' }}>{block.title}</h4>
                      <p style={{ whiteSpace: 'pre-wrap', fontSize: '0.95rem', color: 'var(--color-muted)', lineHeight: '1.6' }}>{block.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {modalData.link && (
                <div style={{marginTop: '30px'}}>
                    <a href={modalData.link} className="btn btn-secondary" target="_blank" rel="noreferrer">
                        Visit Website &rarr;
                    </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Testimonials;
