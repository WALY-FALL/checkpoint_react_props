import React from 'react';
import { Card } from 'react-bootstrap';

const Player = ({ name, age, position, club, jerseyNumber, nationality, image }) => {
  return (
    <Card style={{ width: '18rem', margin: '1rem' }}>
      <Card.Img variant="top" src={image} alt={name} style={{ height: '250px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title style={{color:'black'}}>{name}</Card.Title>
        <Card.Text><strong>Age:</strong> {age}</Card.Text>
        <Card.Text><strong>Position:</strong> {position}</Card.Text>
        <Card.Text><strong>Club:</strong> {club}</Card.Text>
        <Card.Text><strong>Jersey Number:</strong> {jerseyNumber}</Card.Text>
        <Card.Text><strong>Nationality:</strong> {nationality}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;

/*const Player = (props) => {
    return (
      <Card>
        <Card.Img src={props.image} />
        <Card.Title>{props.name}</Card.Title>
        <Card.Text>{props.age}</Card.Text>
        <Card.Text>{props.position}</Card.Text>
        <Card.Text>{props.club}</Card.Text>
        <Card.Text>{props.jerseyNumber}</Card.Text>
        <Card.Text>{props.nationality}</Card.Text>
      </Card>
    );
  };
export default Player;*/
