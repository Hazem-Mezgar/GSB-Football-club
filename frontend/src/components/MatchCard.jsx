/*import React from "react";
import { format } from 'date-fns';

function MatchCard({ match }) {
  const formatDate = (date) => format(new Date(date), 'd MMM yyyy, HH:mm');

  return (
    <div className="match-card">
      <h3>{match.opposingTeam}</h3>
      <p>Date: {formatDate(match.date)}</p>
      <p>Lieu: {match.location}</p>
      {match.status === 'completed' && match.score && <p>Score: {match.score}</p>}
      {(match.goalScorers || []).length > 0 && (
        <p>Buteurs: {match.goalScorers.map(g => `${g.player} (${g.time}')`).join(', ')}</p>
      )}
      <p>Statut: {match.status === 'upcoming' ? 'à venir' : match.status === 'postponed' ? 'reporté' : 'terminé'}</p>
    </div>
  );
}

export default MatchCard;*/