import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import '../style.css'; 
import {
  BsBank, BsBroadcast, BsMortarboard, BsHeartPulse, BsFuelPump,
  BsTools, BsCart, BsImage, BsBoxSeam, BsLightning,
  BsCpu, BsController, BsBuilding, BsAirplane
} from 'react-icons/bs';

const industries = [
  { icon: <BsBank />, title: 'Banking & Capital Markets', link: '/industries/banking' },
  { icon: <BsBroadcast />, title: 'Communications, Media & Information Services', link: '/industries/communications' },
  { icon: <BsMortarboard />, title: 'Education & EdTech', link: '/industries/education' },
  { icon: <BsHeartPulse />, title: 'Healthcare & Fitness', link: '/industries/healthcare' },
  { icon: <BsFuelPump />, title: 'Oil & Gas', link: '/industries/oil-gas' },
  { icon: <BsTools />, title: 'Manufacturing', link: '/industries/manufacturing' },
  { icon: <BsCart />, title: 'Retail & E-Commerce', link: '/industries/retail' },
  { icon: <BsImage />, title: 'Real Estate', link: '/industries/real-estate' },
  { icon: <BsBoxSeam />, title: 'Consumer Goods & Distribution', link: '/industries/consumer-goods' },
  { icon: <BsLightning />, title: 'Energy, Resources & Utilities', link: '/industries/energy' },
  { icon: <BsCpu />, title: 'High-Tech & Blockchain', link: '/industries/high-tech' },
  { icon: <BsController />, title: 'Gaming', link: '/industries/gaming' },
  { icon: <BsBuilding />, title: 'Public Sector', link: '/industries/public-service' },
  { icon: <BsAirplane />, title: 'Travel & Logistics', link: '/industries/travel' },
];

const Industries = () => {
  return (
    <section className="industries-section-back">
      <div className="py-5 px-3 px-md-5 industries-section">
        <Container>
          <h3 className="text-center text-white mb-5">
            Select your industry. Discover our impact.
          </h3>
          <Row>
            {industries.map((item, index) => (
              <Col xs={12} sm={6} key={index}>
                <a href={item.link} className="industry-item mb-3 d-flex align-items-center text-decoration-none text-white">
                  <div className="industry-icon">{item.icon}</div>
                  <div className="industry-text">{item.title}</div>
                </a>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </section>
  );
};

export default Industries;
