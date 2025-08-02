import React from 'react';
import '../style.css'; // We'll add custom styles here if needed
import { Container, Row, Col, Button } from 'react-bootstrap';

const StatsSection = () => {
  return (
    <section className="py-5 stats-section">
      <Container>
        <Row className="text-center mb-5">
          <Col md={3} sm={6} className="mb-4">
            <div className="stat-card p-4 border">
              <h2>1500+</h2>
              <div className="d-flex justify-content-center align-items-center mb-2">
                <i className="bi bi-rocket" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <p>Projects Delivered</p>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <div className="stat-card p-4 border">
              <h2>150+</h2>
              <div className="d-flex justify-content-center align-items-center mb-2">
                <i className="bi bi-building" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <p>Startups Served</p>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <div className="stat-card p-4 border">
              <h2>800+</h2>
              <div className="d-flex justify-content-center align-items-center mb-2">
                <i className="bi bi-emoji-smile" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <p>Happy Clients</p>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <div className="stat-card p-4 border">
              <h2>450+</h2>
              <div className="d-flex justify-content-center align-items-center mb-2">
                <i className="bi bi-people" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <p>Team Members</p>
            </div>
          </Col>
        </Row>

        <Row className="justify-content-center" >
          <Col md={6} className="text-center" >
            <div className="experience-circle mx-auto p-5" style={{background:'#2042bfff'}}>
  <h1>15+</h1>
  <div className="d-flex justify-content-center align-items-center mb-2">
    <i className="bi bi-trophy" style={{ fontSize: '1.5rem' }}></i>
  </div>
  <p>Years of Experience</p>
</div>

          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default StatsSection;
