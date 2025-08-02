import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Navigate, useNavigate } from 'react-router';


function Logout() {
  let navigate =  useNavigate()
  return (
    <div>
    
     <Card>
      <Card.Body>
        <Card.Title>Hello user</Card.Title>
        <Card.Text>
        You are SuccessFully loged in
        </Card.Text>
        <Button variant="primary" onClick={() =>navigate("/register") }>Logout</Button>
      </Card.Body>
    </Card> 
    </div>
  )
}

export default Logout
