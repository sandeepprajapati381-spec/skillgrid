import React from 'react';
import { BookOpen, Target, Users, Award, Lightbulb, Heart, TrendingUp } from 'lucide-react';
import { uniqueContent } from '../mock';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <div className="about-hero-badge">Our Story</div>
            <h1 className="hero-large">
              <span className="hero-mathemystic">Mathemystic</span>
              <span className="hero-innovations">Innovations</span>
            </h1>
            <div className="about-hero-decorative"></div>
            <p className="about-hero-slogan">
              "Transforming Education Through Innovation"
            </p>
            <p className="hero-subtitle">
              A vision born from passion, commitment, and the belief that every child 
              deserves access to world-class educational resources.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">
                <Target size={32} strokeWidth={1} />
              </div>
              <h2 className="heading-2">Our Mission</h2>
              <p className="body-large">
                To create educational content that sparks curiosity, builds understanding,
                and empowers learners to reach their full potential through thoughtful,
                research-backed pedagogy.
              </p>
            </div>

            <div className="mission-card">
              <div className="mission-icon">
                <BookOpen size={32} strokeWidth={1} />
              </div>
              <h2 className="heading-2">Our Vision</h2>
              <p className="body-large">
                To be the trusted companion in every student's learning journey,
                recognized for innovative content that makes complex concepts clear
                and learning an enjoyable experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Timeline */}
      <section className="section-padding story-section">
        <div className="container">
          <h2 className="heading-1 section-title">Our Story</h2>
          <div className="story-timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="heading-3">2015: The Beginning</h3>
                <p className="body-regular">
                  Founded by educators frustrated with traditional textbooks, Think was
                  born from a simple idea: learning materials should be as engaging as
                  they are educational.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="heading-3">2017: First Bestseller</h3>
                <p className="body-regular">
                  Our Mathematics Logic Builder became the most recommended workbook
                  in India, validating our concept-first approach to learning.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="heading-3">2020: Digital Innovation</h3>
                <p className="body-regular">
                  Expanded our reach through digital platforms, making quality education
                  accessible to families across the country.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="heading-3">2025: Trusted by Thousands</h3>
                <p className="body-regular">
                  Today, Think workbooks are used by over 50,000 students and recommended
                  by educators nationwide for their innovative approach to learning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Content Style */}
      <section className="section-padding content-style-section">
        <div className="container">
          <h2 className="heading-1 section-title">Our Unique Approach</h2>
          <p className="section-subtitle">
            What makes Think workbooks different from traditional learning materials
          </p>
          <div className="content-style-grid">
            {uniqueContent.map((item, index) => (
              <div key={index} className="content-style-card">
                <h3 className="heading-3">{item.title}</h3>
                <p className="body-regular">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <Users size={32} strokeWidth={1} />
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Happy Students</div>
            </div>
            <div className="stat-card">
              <BookOpen size={32} strokeWidth={1} />
              <div className="stat-number">200+</div>
              <div className="stat-label">Books Published</div>
            </div>
            <div className="stat-card">
              <Award size={32} strokeWidth={1} />
              <div className="stat-number">15+</div>
              <div className="stat-label">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="section-padding founder-section">
        <div className="container">
          <div className="founder-content">
            <div className="founder-image">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop"
                alt="Founder"
              />
            </div>
            <div className="founder-text">
              <h2 className="heading-2">A Message from Our Founder</h2>
              <p className="body-large">
                "Education is not about filling a pail, but lighting a fire. At Think,
                we've dedicated ourselves to creating learning materials that ignite
                curiosity and foster deep understanding. Every workbook we publish is
                crafted with care, tested by educators, and refined through student feedback.
              </p>
              <p className="body-large">
                Our promise is simple: we will never compromise on quality, never stop
                innovating, and never forget that behind every workbook is a student
                whose potential we have the privilege to nurture."
              </p>
              <p className="body-regular founder-signature">
                - Dr. Meera Patel, Founder & Chief Pedagogy Officer
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
