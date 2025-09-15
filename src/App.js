import React from "react";
import { ExpenseProvider } from "./context/ExpenseContext";
import NavbarExp from "./components/NavbarExp";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";
import Category from "./components/Category";
import Settings from "./components/Settings";
import Charts from "./visualize/Chart"; 
import { Container, Row, Col, Card, Tabs, Tab } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <ExpenseProvider>
      <NavbarExp />

      <Container className="mt-4">
        <Row>
          <Col xs={12} md={6} id="add" className="mb-4">
            <Card>
              <Card.Header>Add New Expense</Card.Header>
              <Card.Body>
                <AddExpense />
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={6} className="mb-4">
            <Card>
              <Card.Header>Expense Charts</Card.Header>
              <Card.Body>
                <Charts />
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col xs={12} md={6} id="list" className="mb-4">
            <Card>
              <Card.Header>Expense List</Card.Header>
              <Card.Body>
                <ExpenseList />
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card>
              <Card.Body>
                <Tabs defaultActiveKey="categories" id="settings-tabs" className="mb-3">
                  <Tab eventKey="categories" title="Categories">
                    <Category id="categories" />
                  </Tab>
                  <Tab eventKey="settings" title="Settings">
                    <Settings id="settings" />
                  </Tab>
                </Tabs>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </ExpenseProvider>
  );
}

export default App;
