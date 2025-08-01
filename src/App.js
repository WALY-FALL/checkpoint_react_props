import React from 'react';
import Player from './Player';
import players from './players';
import PlayersList from './PlayersList';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap'; 
import './App.css';
import Footer from './Footer';


function App() {
  /*return (
    <Container>
      <Row>
        {players.map((player, index) => (
          <Col key={index} sm={12} md={6} lg={4} xl={3}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );*/
  
  return(
    <>
    <h1 class='entete'>FIFA Players List</h1>
    <PlayersList />
    <Footer />
   
    </>
  );
}

export default App;
