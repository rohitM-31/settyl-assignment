import React, { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { Card, Button, Modal } from "react-bootstrap";

const Settings = () => {
  const { clearAll } = useContext(ExpenseContext);
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleConfirmClear = () => {
    clearAll();
    setShow(false);
  };

  return (
    <Card className="mb-4">
      <Card.Header as="h5">Settings</Card.Header>
      <Card.Body>
        <p className="mb-3">
          Manage your app settings here. You can reset all data including expenses and categories.
        </p>
        <Button variant="danger" onClick={handleShow}>
          Clear All Data
        </Button>

     
        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Action</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to <strong>clear all data</strong>? <br />
            This action cannot be undone.
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmClear}>
              Yes, Clear All
            </Button>
          </Modal.Footer>
        </Modal>
      </Card.Body>
    </Card>
  );
};

export default Settings;
