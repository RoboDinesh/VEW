import { motion } from 'framer-motion';

export default function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="page-container">
      <div className="container">
        <motion.div initial="initial" animate="animate" variants={fadeInUp} className="section-header">
          <h1 className="heading-xl">About Us</h1>
          <p className="text-muted">30 Years of Industry Excellence.</p>
        </motion.div>

        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          <motion.div className="glass-panel" style={{ padding: '2.5rem' }} initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Company Profile</h2>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              Sri Veranjaneya Engineering Works (VEW) is a pioneer in Road Safety Products, Traffic Management Solutions, Government Tenders, and IT Services. With over 30 years of experience, we pride ourselves on delivering premium quality products and seamless installation services across government, public, and private sectors.
            </p>
          </motion.div>

          <motion.div className="glass-panel" style={{ padding: '2.5rem' }} initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Our Mission</h2>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              To ensure safer roads and robust infrastructure by providing innovative, high-quality engineering and technological solutions tailored to modern demands.
            </p>
          </motion.div>

          <motion.div className="glass-panel" style={{ padding: '2.5rem' }} initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Our Vision</h2>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              To be the global leader and the most trusted partner in traffic management and smart city development, setting industry standards for safety and efficiency.
            </p>
          </motion.div>
          
          <motion.div className="glass-panel" style={{ padding: '2.5rem' }} initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Why Choose Us</h2>
            <ul style={{ paddingLeft: '1.5rem', color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
              <li>30 Years of Unmatched Experience</li>
              <li>Government & Private Supply Capability</li>
              <li>End-to-End Solutions (Manufacturing to Installation)</li>
              <li>Uncompromising Quality and Standards</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
