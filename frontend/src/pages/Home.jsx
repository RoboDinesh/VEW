import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, FileText, Settings, Users, ArrowUpRight } from 'lucide-react';
import './Home.css';

export default function Home() {
  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <motion.div 
            className="hero-content"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.h1 variants={fadeInUp} className="heading-xl">
              Engineering the Future of <span className="text-gradient">Road Safety</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="hero-subtitle">
              Your Trusted Partner for Road Safety, Traffic Management & Government Tender Solutions. Delivering excellence with 30 years of industry experience.
            </motion.p>
            <motion.div variants={fadeInUp} className="hero-cta">
              <Link to="/products" className="btn-primary">
                Explore Products <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </Link>
              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
        <div className="hero-bg-glow"></div>
      </section>

      {/* Services Overview Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-lg">Our Expertise</h2>
            <p className="text-muted">Comprehensive solutions tailored for government and private sectors.</p>
          </div>
          
          <div className="services-grid">
            <motion.div className="service-card glass-panel hover-lift" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
              <ShieldCheck className="service-icon" size={40} />
              <h3>Road Safety Products</h3>
              <p>Premium barricades, cones, blinkers, and reflective gears ensuring maximum safety.</p>
              <Link to="/products" className="service-link">View Catalogue <ArrowUpRight size={16}/></Link>
            </motion.div>

            <motion.div className="service-card glass-panel hover-lift" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
              <Settings className="service-icon" size={40} />
              <h3>Traffic Management</h3>
              <p>Advanced electronics, radar guns, and solar lighting solutions for effective control.</p>
              <Link to="/services" className="service-link">Learn More <ArrowUpRight size={16}/></Link>
            </motion.div>

            <motion.div className="service-card glass-panel hover-lift" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
              <FileText className="service-icon" size={40} />
              <h3>Government Tenders</h3>
              <p>Specialized execution of large-scale government supply and installation projects.</p>
              <Link to="/tenders" className="service-link">View Tenders <ArrowUpRight size={16}/></Link>
            </motion.div>
            
            <motion.div className="service-card glass-panel hover-lift" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
              <Users className="service-icon" size={40} />
              <h3>IT & Security</h3>
              <p>CCTV, Drones, Biometrics, and IT infrastructure solutions for modern needs.</p>
              <Link to="/services" className="service-link">Learn More <ArrowUpRight size={16}/></Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
           <div className="section-header">
            <h2 className="heading-lg">Featured Products</h2>
            <Link to="/products" className="btn-outline">View All</Link>
          </div>
          <div className="featured-grid">
            <div className="product-card hover-lift glass-panel">
              <div className="product-image placeholder-bg"></div>
              <div className="product-info">
                <h4>Expandable Barricades</h4>
                <p>High-visibility safety barricades.</p>
              </div>
            </div>
            <div className="product-card hover-lift glass-panel">
              <div className="product-image placeholder-bg"></div>
              <div className="product-info">
                <h4>Solar Blinkers</h4>
                <p>Energy-efficient traffic warning lights.</p>
              </div>
            </div>
            <div className="product-card hover-lift glass-panel">
              <div className="product-image placeholder-bg"></div>
              <div className="product-info">
                <h4>Speed Radar Guns</h4>
                <p>Precision speed enforcement technology.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Intro & Stats */}
      <section className="about-section">
        <div className="container about-container glass-panel">
          <div className="about-content">
            <h2>30 Years of Excellence</h2>
            <p>
              Sri Veranjaneya Engineering Works (VEW) is a pioneer in manufacturing and supplying top-tier road safety equipment, traffic management systems, and IT solutions.
            </p>
            <div className="stats-grid">
              <div className="stat">
                <span className="stat-number text-gradient">30+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number text-gradient">500+</span>
                <span className="stat-label">Govt Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number text-gradient">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
