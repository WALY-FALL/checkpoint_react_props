import React from 'react';
import Player from './Player';        // Import the Player component
import players from './players';     // Import the players array

const PlayersList = () => {
  return (
    <div style={styles.list}>
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
};

const styles = {
  list: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1rem',
    padding: '2rem'
  }
};

export default PlayersList;
