
import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import {
  Card,
  Form,
  InputGroup,
  ListGroup,
  Row,
  Col,
  Badge,
} from "react-bootstrap";

const ExpenseList = () => {
  const { expenses } = useContext(ExpenseContext);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("latest");

  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const totalToday = expenses
    .filter((exp) => new Date(exp.date) >= startOfToday)
    .reduce((sum, exp) => sum + exp.amount, 0);

  const totalThisWeek = expenses
    .filter((exp) => new Date(exp.date) >= startOfWeek)
    .reduce((sum, exp) => sum + exp.amount, 0);

  const totalThisMonth = expenses
    .filter((exp) => new Date(exp.date) >= startOfMonth)
    .reduce((sum, exp) => sum + exp.amount, 0);

 
  const filtered = expenses
    .filter(
      (exp) =>
        exp.note.toLowerCase().includes(search.toLowerCase()) ||
        exp.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "latest") return new Date(b.date) - new Date(a.date);
      if (sort === "highest") return b.amount - a.amount;
      return 0;
    });

  return (
    <div>
     
      <Row className="mb-4">
        <Col md={4}>
          <Card bg="light" className="text-center">
            <Card.Body>
              <Card.Title>Today</Card.Title>
              <h5>
                <Badge bg="success">₹{totalToday}</Badge>
              </h5>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card bg="light" className="text-center">
            <Card.Body>
              <Card.Title>This Week</Card.Title>
              <h5>
                <Badge bg="info">₹{totalThisWeek}</Badge>
              </h5>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card bg="light" className="text-center">
            <Card.Body>
              <Card.Title>This Month</Card.Title>
              <h5>
                <Badge bg="primary">₹{totalThisMonth}</Badge>
              </h5>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    
      <Card className="mb-3">
        <Card.Body>
          <Row>
            <Col md={6}>
              <InputGroup>
                <Form.Control
                  type="text"
                  placeholder="Search by note or category"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </InputGroup>
            </Col>
            <Col md={6}>
              <Form.Select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="latest">Latest First</option>
                <option value="highest">Highest Amount First</option>
              </Form.Select>
            </Col>
          </Row>
        </Card.Body>
      </Card>

     
      <Card>
        <Card.Header>All Expenses</Card.Header>
        <ListGroup variant="flush">
          {filtered.length > 0 ? (
            filtered.map((exp) => (
              <ListGroup.Item key={exp.id}>
                <Row>
                  <Col>
                    <strong>₹{exp.amount}</strong> - {exp.category}
                  </Col>
                  <Col>{exp.note || "No Note"}</Col>
                  <Col className="text-end text-muted">
                    {new Date(exp.date).toLocaleDateString()}
                  </Col>
                </Row>
              </ListGroup.Item>
            ))
          ) : (
            <ListGroup.Item className="text-center text-muted">
              No expenses found
            </ListGroup.Item>
          )}
        </ListGroup>
      </Card>
    </div>
  );
};

export default ExpenseList;
