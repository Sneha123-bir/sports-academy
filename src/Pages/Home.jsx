
import { Link } from "react-router-dom";
import {
  Trophy,
  Target,
  Users,
  Medal,
  ArrowRight
} from "lucide-react";

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            WELCOME TO OM SAI SPORTS ACADEMY
          </span>

          <h1>
            DREAM BIG.
            <br />
            <span>PLAY STRONG.</span>
            <br />
            WIN TOGETHER.
          </h1>

          <p>
            Build your skills, develop confidence and
            achieve your sporting dreams with professional
            training at Om Sai Sports Academy.
          </p>

          <div className="hero-buttons">
            <Link to="/admission" className="primary-btn">
              Apply for Admission <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="section-heading">
          <span>ABOUT US</span>
          <h2>Develop Your Sporting Potential</h2>
          <p>
            We encourage students to learn, grow and
            achieve excellence through sports.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <Trophy />
            <h3>Quality Training</h3>
            <p>Focus on skills and performance.</p>
          </div>

          <div className="feature-card">
            <Target />
            <h3>Clear Goals</h3>
            <p>Work towards your sporting dreams.</p>
          </div>

          <div className="feature-card">
            <Users />
            <h3>Teamwork</h3>
            <p>Learn discipline and team spirit.</p>
          </div>

          <div className="feature-card">
            <Medal />
            <h3>Excellence</h3>
            <p>Improve yourself with every practice.</p>
          </div>

        </div>
      </section>

      <section className="join-section">
        <h2>Ready to Start Your Sports Journey?</h2>
        <p>Take the first step towards achieving your dreams.</p>
        <Link to="/admission" className="primary-btn">
          Register Now <ArrowRight size={18} />
        </Link>
      </section>

    </div>
  );
}

export default Home;
