import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="page-container">
      <div className="container">
        <motion.div initial="initial" animate="animate" variants={fadeInUp} className="section-header text-center">
          <h1 className="heading-xl">Contact Us</h1>
          <p className="text-muted">Get in touch for tenders, inquiries, or support.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', margin: '3rem 0' }}>
          <motion.div className="glass-panel" style={{ padding: '2.5rem' }} initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
            <h2 style={{ marginBottom: '2rem' }}>Get in Touch</h2>
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <MapPin style={{ color: 'var(--color-secondary)' }} size={24} />
              <div>
                <strong>Address</strong>
                <p className="text-muted">Auto Complex, Shivamogga, Karnataka</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <Phone style={{ color: 'var(--color-secondary)' }} size={24} />
              <div>
                <strong>Phone & WhatsApp</strong>
                <p className="text-muted">+91 80883 95445</p>
                <p className="text-muted">+91 98867 31687</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <Mail style={{ color: 'var(--color-secondary)' }} size={24} />
              <div>
                <strong>Email</strong>
                <p className="text-muted">veranjaneyaenterprises@vesafetytech.com</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="glass-panel" style={{ padding: '2.5rem' }} initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
            <h2 style={{ marginBottom: '2rem' }}>Send an Inquiry</h2>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Name</label>
                <input type="text" placeholder="Your Name" required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.5)' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Phone Number</label>
                <input type="tel" placeholder="Your Phone Number" required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.5)' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Message</label>
                <textarea placeholder="How can we help you?" rows={4} required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </motion.div>
        </div>

        <motion.div className="glass-panel" style={{ padding: '1rem' }} initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1m2!1s0x3bba8af3d548fbdd%3A0xf59d1872df03d29a!2sAuto%20Complex%2C%20Shivamogga%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="400" 
            style={{ border: 0, borderRadius: '8px' }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade">
          </iframe>
        </motion.div>
      </div>
    </div>
  );
}
