import newhomepage from './assets/newhomepage.jpeg';
import { FaBullseye, FaEye, FaHandsHelping, FaBriefcase } from "react-icons/fa";
import { HiCheckCircle } from "react-icons/hi";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown, FaChevronUp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock} from "react-icons/fa";
import { FaBalanceScale, FaCalculator, FaChartLine, FaUniversity } from "react-icons/fa";
import { MdBusinessCenter } from "react-icons/md";
import { GiOfficeChair } from "react-icons/gi";
// import {FaChevronDown as ChevronDown,FaChevronUp as ChevronUp} from "react-icons/fa";
import AA2 from './assets/AA2.jpg';
import BCAfrican from './assets/BCAfrican.jpg';
import BOIafrican from './assets/BOIafrican.jpg';
import CFafrican from "./assets/CFafrican.jpg";
import IOBafricans from './assets/IOBafricans.jpg';
import TSafrican from './assets/TSafrican.jpg';
import Ceoimg from "./assets/Ceoimg.png";






const services = [
    {
      title: "Audit",
      icon: <FaBalanceScale />,
      text: "We provide independent audit services that enhance credibility, compliance, and transparency. Our audit approach focuses on risk assessment, internal controls, and financial reporting integrity to improve operational effectiveness and stakeholder confidence."
    },
    {
    title: "Tax Services",
    icon: <FaCalculator />,
    text: "We offer comprehensive tax planning, advisory, and compliance services aimed at minimizing tax liabilities while ensuring full compliance with tax regulations."
    },
    {
    title: "Business Consultancy",
    icon: <MdBusinessCenter />,
    text: "Our advisory services help organizations streamline operations, improve profitability, and develop strategic growth plans through in-depth business analysis and performance management."
    },
     {
    title: "Corporate Finance",
    icon: <FaChartLine />,
    text: "We provide financial modelling, appraisal, and capital advisory services to support business expansion, project financing, mergers, and investment decisions."
    },
    {
    title: "Incorporation of Business",
    icon: <GiOfficeChair />,
    text: "We assist individuals and businesses with company registration and legal structuring, ensuring compliance with regulatory requirements while positioning businesses for growth and tax efficiency."
    },
    {
    title: "Business Development Service Provider(BOI)",
    icon: <FaUniversity />,
    text: "We support clients through the BOI funding process including proposal writing, documentation, application, and post-funding advisory to ensure long-term business success."
    }
];


function ServiceCard({ service }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
  const hash = window.location.hash.replace("#", "");
  if (!hash) return;

  const element = document.getElementById(hash);

  if (element) {
    setTimeout(() => {
      element.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }
}, []);

  return (
    <div className="service-card reveal">
      <div className="service-icon-wrapper">
        {service.icon}
      </div>

      <h3 className="service-title">{service.title}</h3>

      <p className="service-description">
        {service.text}
      </p>
    </div>
  );
}


function Home() {

  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
{ q: "Do you work with startups and SMEs?", a: "Yes, we support startups, growing enterprises, and established organizations across various industries." },
{ q: "Can you help with business registration and tax setup?", a: "Yes, we handle incorporation and ensure complete tax compliance from inception." },
{ q: "Do you offer advisory beyond accounting?", a: "Yes, we provide business consultancy, corporate finance, and BOI funding advisory." },
{ q: "How confidential is my information?", a: "We operate under strict professional confidentiality and data protection standards." },
{ q: "Can you assist with bank charge recoveries?", a: "Yes, we review transaction statements and follow formal recovery processes." }
];

useEffect(() => {
  const items = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((item) => observer.observe(item));

  return () => observer.disconnect();
}, []);


useEffect(() => {
  const image = document.querySelector(".leadership-image");
  const text = document.querySelector(".leadership-content");

  const handleScroll = () => {
    if (!image || !text) return;

    const scrollY = window.scrollY;

    image.style.transform = `translateY(${scrollY * 0.04}px) translateX(0) scale(1)`;
    text.style.transform = `translateY(${scrollY * 0.02}px) translateX(0)`;
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <>
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${newhomepage})` }}>
      </section>
<div className="about-wrapper" id="about">
    <div className='about-wrap'>
      <div className='about-wrap1'>
          <h1 className="about-heading reveal"><FaBriefcase/>About us</h1>

          <p className="about-highlight">
            We are a firm of Chartered Accountants dedicated to delivering accurate,
            ethical, and growth-focused financial solutions.
          </p>

          <div className="about-text">
              <p>
                Our professionals bring strong experience across audit, taxation, corporate
                finance, and business advisory, enabling us to support businesses from formation
                to expansion.
              </p>

              <p>
                We work closely with our clients to understand their business goals and provide
                practical guidance tailored to their unique needs. Our approach is client-focused,
                transparent, and driven by a passion for excellence.
              </p>

              <p>
                With a commitment to professional integrity and continuous improvement, we strive
                to be more than service providers, we become strategic partners in your success.
              </p>
          </div>
      </div>

    <div>
        <div>
            <h2 className="section-title reveal"><FaEye/>Our Vision</h2>
            <p>
              To be a trusted financial and business advisory firm recognized for professionalism,
              accuracy, and strategic impact in empowering businesses to grow sustainably.
            </p>
        </div>
        <div>
            <h2 className="section-title reveal"><FaBullseye/>Our Mission</h2>
            <p>
              To deliver reliable audit, tax, financial, and advisory services with integrity,
              competence, and commitment helping our clients achieve regulatory compliance,
              financial clarity, and business growth.
            </p>
        </div>

        <div>
            <h2 className="section-title reveal"><FaHandsHelping />Our Values</h2>
            <p>
              Integrity, professionalism, reliability, and commitment to quality service.
            </p>
            </div>
       </div>
    </div>
      <div className="services-section" id="services">
        <h1 className="section-title reveal">Our Services</h1>
        
        <div className="services-grid">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} />
          ))}
        </div>
      </div>

      <div className="contact-faq" id="contact">
      <div className="contact-box">

      <form className="contact-form">
      <label>Name</label>
      <input type="text" placeholder="Enter your name" />


      <label>Email</label>
      <input type="email" placeholder="Enter your email" />


      <label>Message</label>
      <textarea placeholder="Write your message..."></textarea>

      <h2>Get in Touch</h2>
      <p>We’re here to support your financial and business needs.</p>


      <div className="contact-info">
      <p><FaPhone /> 08132682752, 08055281824</p>
      <p><FaEnvelope /> olukayodeolupayimo@gmail.com</p>
      <p><FaMapMarkerAlt /> 40 Ibadan Road, Beside Glo Office, Ijebu Ode</p>
      <p><FaClock /> Mon – Fri, 8:30AM – 5PM</p>
      </div>

      {/* 
      <div className="newsletter">
      <input type="checkbox" /> Subscribe to Newsletter
      </div> */}

      
      <button type="submit">Submit</button>
      </form>
      </div>
      
      
      {/* FAQ */}
      <div className="faq-box">
      <h2>Frequently Asked Questions</h2>
      
      
      {faqs.map((item, i) => (
      <div
      key={i}
      className="faq-item"
      onClick={() => setOpenIndex(openIndex === i ? null : i)}
      >
      <div className="faq-question">
      <p>{item.q}</p>
      {openIndex === i ? <FaChevronUp /> : <FaChevronDown />}
      </div>
      
      
      {openIndex === i && <p className="faq-answer">{item.a}</p>}
      </div>
      ))}
      </div>
      </div>

        </div>




    <div className="about-wrapper reveal" id="leadership">
  <h1 className="about-heading">
    <FaBriefcase /> Meet Our Founder & Partners
  </h1>

  <div className="leadership-grid">
       {/* CONTENT COLUMN (LEFT) */}
      <div className="leadership-content">
        <p className="about-highlight">
          Olupayimo Olukayode & Co. (OO&CO) is led by seasoned professionals with deep
          expertise in accounting, audit, taxation, and advisory services.
        </p>

          <div className="about-text">
            <p>
              <strong>Pastor Michael Kayode Olupayimo, FCA, MBA</strong> is the Managing
              Partner and Principal Partner of Olupayimo Olukayode & Co. (OO&CO).
              He is a seasoned Chartered Accountant and the founding force behind the firm,
              which evolved from <strong>Shina Teluwo & Co.</strong>
            </p>

            <p>
              Pastor Olupayimo built his career through professional training and
              practice within reputable chartered accounting firms in Nigeria,
              gaining extensive experience across audit, taxation, financial
              consultancy, and advisory services.
            </p>

            <p>
              His leadership philosophy emphasizes professional ethics,
              disciplined practice, and the use of modern technology to deliver
              high-quality services that meet global standards.
            </p>

            <p>
              He is supported by a strong partnership team comprising
              <strong> Mr. Babatunde Aderemi Ogunsanya, FCA</strong> and
              <strong> Mr. Oladimeji Ayodele, FCA, FCTI</strong>.
            </p>

            <p>
              This collaborative leadership structure forms the backbone of OO&CO’s
              steady growth, strong governance, and trusted professional reputation.
            </p>
          </div>
      </div>

      {/* IMAGE COLUMN (RIGHT) */}
      <div className="leadership-image">
        <img src={Ceoimg} alt="Managing Partner - OO&CO" />
      </div>
  </div>


</div>
          </>
        );
    }

export default Home