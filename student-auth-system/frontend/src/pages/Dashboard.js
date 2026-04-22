import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Container, Card, Button, Form, Alert, Row, Col, Tabs, Tab } from 'react-bootstrap';
import './Dashboard.css';

const Dashboard = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('profile');
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [courseData, setCourseData] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [courseMessage, setCourseMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await api.get('/student/profile');
      setStudent(response.data.student);
      setCourseData(response.data.student.course);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch profile');
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMessage('');

    try {
      await api.put('/student/update-password', passwordData);
      setPasswordMessage('Password updated successfully!');
      setPasswordData({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (err) {
      setPasswordMessage(err.response?.data?.message || 'Failed to update password');
    }
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    setCourseMessage('');

    try {
      const response = await api.put('/student/update-course', { course: courseData });
      setStudent(response.data.student);
      setCourseMessage('Course updated successfully!');
    } catch (err) {
      setCourseMessage(err.response?.data?.message || 'Failed to update course');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <Container className="dashboard-container">
        <p>Loading...</p>
      </Container>
    );
  }

  return (
    <Container className="dashboard-container">
      <Row className="mb-4">
        <Col>
          <div className="dashboard-header">
            <h1>Student Dashboard</h1>
            <Button variant="danger" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col lg={8}>
          <Card className="dashboard-card">
            <Card.Body>
              <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-3">
                {/* Profile Tab */}
                <Tab eventKey="profile" title="Profile">
                  <div className="profile-section">
                    <h4>Student Information</h4>
                    <div className="profile-info">
                      <p>
                        <strong>Name:</strong> {student?.name}
                      </p>
                      <p>
                        <strong>Email:</strong> {student?.email}
                      </p>
                      <p>
                        <strong>Course:</strong> {student?.course}
                      </p>
                      <p>
                        <strong>Member Since:</strong>{' '}
                        {new Date(student?.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </Tab>

                {/* Update Password Tab */}
                <Tab eventKey="password" title="Update Password">
                  <Form onSubmit={handlePasswordSubmit}>
                    {passwordMessage && (
                      <Alert variant={passwordMessage.includes('successfully') ? 'success' : 'danger'}>
                        {passwordMessage}
                      </Alert>
                    )}
                    <Form.Group className="mb-3">
                      <Form.Label>Old Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="oldPassword"
                        value={passwordData.oldPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter your old password"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>New Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter new password"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Confirm Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        placeholder="Confirm new password"
                        required
                      />
                    </Form.Group>

                    <Button variant="primary" type="submit">
                      Update Password
                    </Button>
                  </Form>
                </Tab>

                {/* Change Course Tab */}
                <Tab eventKey="course" title="Change Course">
                  <Form onSubmit={handleCourseSubmit}>
                    {courseMessage && (
                      <Alert variant={courseMessage.includes('successfully') ? 'success' : 'danger'}>
                        {courseMessage}
                      </Alert>
                    )}
                    <Form.Group className="mb-3">
                      <Form.Label>Select Course</Form.Label>
                      <Form.Select value={courseData} onChange={(e) => setCourseData(e.target.value)}>
                        <option>Computer Science</option>
                        <option>Electronics</option>
                        <option>Mechanical</option>
                        <option>Civil</option>
                        <option>Electrical</option>
                        <option>Other</option>
                      </Form.Select>
                    </Form.Group>
                    <Button variant="primary" type="submit">
                      Update Course
                    </Button>
                  </Form>
                </Tab>
              </Tabs>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
