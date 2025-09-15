import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { Card, Form, Button, ListGroup, Row, Col, InputGroup } from "react-bootstrap";

const Category = () => {
  const { categories, setCategories } = useContext(ExpenseContext);
  const [newCat, setNewCat] = useState("");

  const addCategory = () => {
    if (newCat.trim() && !categories.includes(newCat.trim())) {
      setCategories([...categories, newCat.trim()]);
      setNewCat("");
    }
  };

  return (
    <Card className="mb-4">
      <Card.Header as="h5">Manage Categories</Card.Header>
      <Card.Body>
      
        <ListGroup className="mb-3">
          {categories.map((c, i) => (
            <ListGroup.Item key={i}>{c}</ListGroup.Item>
          ))}
        </ListGroup>
        <Row>
          <Col md={8}>
            <InputGroup>
              <Form.Control
                type="text"
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                placeholder="Enter new category"
              />
            </InputGroup>
          </Col>
          <Col md={4}>
            <Button variant="primary" className="w-100" onClick={addCategory}>
              Add Category
            </Button>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default Category;
