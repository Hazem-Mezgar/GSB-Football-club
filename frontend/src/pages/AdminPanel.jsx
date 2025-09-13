import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";
import { format, formatDistanceToNow } from 'date-fns';

// --- Joueurs CRUD ---
function CrudJoueurs() {
  const [joueurs, setJoueurs] = useState([]);
  const [form, setForm] = useState({ nom: "", poste: "", numero: "", photoFile: null });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch("http://localhost:5000/api/joueurs", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401) throw new Error('Non autorisé');
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setJoueurs(data);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors du chargement des joueurs : ' + err.message);
        if (err.message === 'Non autorisé') navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    setForm(prev => ({
      ...prev,
      [name === "photo" ? "photoFile" : name]: name === "photo" ? files[0] : value
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData();
    formData.append("nom", form.nom);
    formData.append("poste", form.poste);
    formData.append("numero", form.numero);
    if (form.photoFile) formData.append("photo", form.photoFile);

    const token = localStorage.getItem('token');
    const url = editId ? `http://localhost:5000/api/joueurs/${editId}` : "http://localhost:5000/api/joueurs";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const joueur = await res.json();
      if (editId) {
        setJoueurs(joueurs.map(j => j._id === editId ? joueur : j));
      } else {
        setJoueurs([...joueurs, joueur]);
      }
      setForm({ nom: "", poste: "", numero: "", photoFile: null });
      setEditId(null);
    } catch (err) {
      console.error(err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de l\'opération : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = joueur => {
    setForm({
      nom: joueur.nom,
      poste: joueur.poste,
      numero: joueur.numero,
      photoFile: null
    });
    setEditId(joueur._id);
    setError(null);
  };

  const handleDelete = async id => {
    setError(null);
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/joueurs/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      await res.json();
      setJoueurs(joueurs.filter(j => j._id !== id));
    } catch (err) {
      console.error(err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de la suppression : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Gestion des Joueurs</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Chargement...</p>}
      {joueurs.length === 0 && !loading && !error && <p>Aucun joueur trouvé.</p>}
      <form className="admin-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
        <input name="poste" placeholder="Poste" value={form.poste} onChange={handleChange} required />
        <input name="numero" type="number" placeholder="Numéro" value={form.numero} onChange={handleChange} required />
        <input name="photo" type="file" accept="image/*" onChange={handleChange} />
        <button type="submit" disabled={loading}>{editId ? "Modifier" : "Ajouter"}</button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ nom: "", poste: "", numero: "", photoFile: null });
              setError(null);
            }}
            disabled={loading}
          >
            Annuler
          </button>
        )}
      </form>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Photo</th>
            <th>Nom</th>
            <th>Poste</th>
            <th>Numéro</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {joueurs.map(j => (
            <tr key={j._id}>
              <td>
                {j.photo && (
                  <img
                    src={`http://localhost:5000/${j.photo}`}
                    alt={j.nom}
                    style={{ width: 40, height: 40, objectFit: "cover", borderRadius: "50%" }}
                  />
                )}
              </td>
              <td>{j.nom}</td>
              <td>{j.poste}</td>
              <td>{j.numero}</td>
              <td>
                <button onClick={() => handleEdit(j)} disabled={loading}>✏️</button>
                <button onClick={() => handleDelete(j._id)} disabled={loading}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- News CRUD ---
function CrudTrendingNews() {
  const [news, setNews] = useState([]);
  const [form, setForm] = useState({ title: "", date: "", imageFile: null });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch("http://localhost:5000/api/news", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401) throw new Error('Non autorisé');
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setNews(data);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors du chargement des actualités : ' + err.message);
        if (err.message === 'Non autorisé') navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    setForm(prev => ({
      ...prev,
      [name === "image" ? "imageFile" : name]: name === "image" ? files[0] : value
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("date", form.date || new Date().toISOString());
    if (form.imageFile) formData.append("image", form.imageFile);

    const token = localStorage.getItem('token');
    const url = editId ? `http://localhost:5000/api/news/${editId}` : "http://localhost:5000/api/news";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const newsItem = await res.json();
      if (editId) {
        setNews(news.map(n => n._id === editId ? newsItem : n));
      } else {
        setNews([...news, newsItem]);
      }
      setForm({ title: "", date: "", imageFile: null });
      setEditId(null);
    } catch (err) {
      console.error(err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de l\'opération : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = newsItem => {
    setForm({
      title: newsItem.title,
      date: new Date(newsItem.date).toISOString().slice(0, 16),
      imageFile: null
    });
    setEditId(newsItem._id);
    setError(null);
  };

  const handleDelete = async id => {
    setError(null);
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/news/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      await res.json();
      setNews(news.filter(n => n._id !== id));
    } catch (err) {
      console.error(err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de la suppression : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = date => {
    const newsDate = new Date(date);
    const now = new Date();
    if (now - newsDate < 24 * 60 * 60 * 1000) {
      return formatDistanceToNow(newsDate, { addSuffix: true });
    }
    return format(newsDate, 'd MMM yyyy, hh:mm a');
  };

  return (
    <div>
      <h2>Gestion des Actualités Tendances</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Chargement...</p>}
      {news.length === 0 && !loading && !error && <p>Aucune actualité trouvée.</p>}
      <form className="admin-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="title" placeholder="Titre" value={form.title} onChange={handleChange} required />
        <input name="date" type="datetime-local" value={form.date} onChange={handleChange} />
        <input name="image" type="file" accept="image/*" onChange={handleChange} />
        <button type="submit" disabled={loading}>{editId ? "Modifier" : "Ajouter"}</button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ title: "", date: "", imageFile: null });
              setError(null);
            }}
            disabled={loading}
          >
            Annuler
          </button>
        )}
      </form>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Titre</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {news.map(n => (
            <tr key={n._id}>
              <td>
                {n.image && (
                  <img
                    src={`http://localhost:5000/${n.image}`}
                    alt={n.title}
                    style={{ width: 40, height: 40, objectFit: "cover", borderRadius: "50%" }}
                  />
                )}
              </td>
              <td>{n.title}</td>
              <td>{formatDate(n.date)}</td>
              <td>
                <button onClick={() => handleEdit(n)} disabled={loading}>✏️</button>
                <button onClick={() => handleDelete(n._id)} disabled={loading}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- Matchs CRUD ---
function CrudMatchs() {
  const [matches, setMatches] = useState([]);
  const [form, setForm] = useState({
    date: "",
    location: "",
    opposingTeam: "",
    score: "",
    goalScorers: [{ player: "", time: "" }],
    status: "upcoming"
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch("http://localhost:5000/api/matches", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401) throw new Error('Non autorisé');
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setMatches(data);
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching matches:', err);
        setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors du chargement des matchs : ' + err.message);
        if (err.message === 'Non autorisé') navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleGoalScorerChange = (index, field, value) => {
    const newGoalScorers = [...form.goalScorers];
    newGoalScorers[index][field] = value;
    setForm(prev => ({ ...prev, goalScorers: newGoalScorers }));
  };

  const addGoalScorer = () => {
    setForm(prev => ({
      ...prev,
      goalScorers: [...prev.goalScorers, { player: "", time: "" }]
    }));
  };

  const removeGoalScorer = index => {
    const newGoalScorers = form.goalScorers.filter((_, i) => i !== index);
    setForm(prev => ({ ...prev, goalScorers: newGoalScorers }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const matchData = {
      date: form.date,
      location: form.location,
      opposingTeam: form.opposingTeam,
      score: form.status === "completed" ? form.score : "",
      goalScorers: form.goalScorers.filter(g => g.player && g.time),
      status: form.status
    };

    const token = localStorage.getItem('token');
    const url = editId ? `http://localhost:5000/api/matches/${editId}` : "http://localhost:5000/api/matches";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(matchData)
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const updatedMatch = await res.json();
      if (editId) {
        setMatches(matches.map(m => m._id === editId ? updatedMatch : m));
      } else {
        setMatches([...matches, updatedMatch]);
      }
      setForm({
        date: "",
        location: "",
        opposingTeam: "",
        score: "",
        goalScorers: [{ player: "", time: "" }],
        status: "upcoming"
      });
      setEditId(null);
    } catch (err) {
      console.error('Error submitting match:', err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de l\'opération : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = match => {
    setForm({
      date: match.date ? new Date(match.date).toISOString().slice(0, 16) : "",
      location: match.location,
      opposingTeam: match.opposingTeam,
      score: match.status === "completed" ? match.score : "",
      goalScorers: match.goalScorers || [{ player: "", time: "" }],
      status: match.status
    });
    setEditId(match._id);
    setError(null);
  };

  const handleDelete = async id => {
    setError(null);
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/matches/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      await res.json();
      setMatches(matches.filter(m => m._id !== id));
    } catch (err) {
      console.error('Error deleting match:', err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de la suppression : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = date => {
    const matchDate = new Date(date);
    const now = new Date();
    if (now - matchDate < 24 * 60 * 60 * 1000) {
      return formatDistanceToNow(matchDate, { addSuffix: true });
    }
    return format(matchDate, 'd MMM yyyy, HH:mm');
  };

  return (
    <div>
      <h2>Gestion des Matchs</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Chargement...</p>}
      {matches.length === 0 && !loading && !error && <p>Aucun match trouvé.</p>}
      <form className="admin-form" onSubmit={handleSubmit}>
        <input name="date" type="datetime-local" value={form.date} onChange={handleChange} required />
        <input name="location" placeholder="Lieu" value={form.location} onChange={handleChange} required />
        <input name="opposingTeam" placeholder="Équipe adverse" value={form.opposingTeam} onChange={handleChange} required />
        {form.status === "completed" && (
          <input name="score" placeholder="Score (ex: 2-1)" value={form.score} onChange={handleChange} required />
        )}
        <div>
          {form.goalScorers.map((scorer, index) => (
            <div key={index} style={{ marginBottom: '10px' }}>
              <input
                placeholder="Joueur"
                value={scorer.player}
                onChange={e => handleGoalScorerChange(index, 'player', e.target.value)}
              />
              <input
                type="number"
                placeholder="Minute"
                value={scorer.time}
                onChange={e => handleGoalScorerChange(index, 'time', e.target.value)}
              />
              <button type="button" onClick={() => removeGoalScorer(index)} disabled={form.goalScorers.length <= 1}>
                Supprimer
              </button>
            </div>
          ))}
          <button type="button" onClick={addGoalScorer}>Ajouter un buteur</button>
        </div>
        <select name="status" value={form.status} onChange={handleChange} required>
          <option value="upcoming">À venir</option>
          <option value="completed">Terminé</option>
          <option value="postponed">Reporté</option>
        </select>
        <button type="submit" disabled={loading}>{editId ? "Modifier" : "Ajouter"}</button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({
                date: "",
                location: "",
                opposingTeam: "",
                score: "",
                goalScorers: [{ player: "", time: "" }],
                status: "upcoming"
              });
              setError(null);
            }}
            disabled={loading}
          >
            Annuler
          </button>
        )}
      </form>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Lieu</th>
            <th>Équipe adverse</th>
            <th>Score</th>
            <th>Buteurs</th>
            <th>Statut</th>
            <th>Dernière Mise à Jour</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((m, idx) => (
            <tr key={m._id}>
              <td>{formatDate(m.date)}</td>
              <td>{m.location}</td>
              <td>{m.opposingTeam}</td>
              <td>{m.score || '-'}</td>
              <td>{m.goalScorers && m.goalScorers.map((g, i) => <div key={i}>{`${g.player} (${g.time}')`}</div>)}</td>
              <td>{m.status}</td>
              <td>{formatDate(m.updatedAt)}</td>
              <td>
                <button onClick={() => handleEdit(m)} disabled={loading}>✏️</button>
                <button onClick={() => handleDelete(m._id)} disabled={loading}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- Galerie CRUD ---
function CrudGalerie() {
  const [galerie, setGalerie] = useState([]);
  const [form, setForm] = useState({ description: "", mediaFile: null });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch("http://localhost:5000/api/galerie", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401) throw new Error('Non autorisé');
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setGalerie(data);
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching galerie:', err);
        setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors du chargement de la galerie : ' + err.message);
        if (err.message === 'Non autorisé') navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    setForm(prev => ({
      ...prev,
      [name === "media" ? "mediaFile" : name]: name === "media" ? files[0] : value
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData();
    formData.append("description", form.description);
    if (form.mediaFile) {
      formData.append("media", form.mediaFile);
    } else {
      setError('Une image ou une vidéo est requise.');
      setLoading(false);
      return;
    }

    const token = localStorage.getItem('token');
    try {
      const res = await fetch("http://localhost:5000/api/galerie", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const galerieItem = await res.json();
      setGalerie([...galerie, galerieItem]);
      setForm({ description: "", mediaFile: null });
    } catch (err) {
      console.error('Error submitting galerie:', err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de l\'ajout du média : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async id => {
    setError(null);
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/galerie/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      await res.json();
      setGalerie(galerie.filter(g => g._id !== id));
    } catch (err) {
      console.error('Error deleting galerie:', err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de la suppression : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = date => {
    const galerieDate = new Date(date);
    const now = new Date();
    if (now - galerieDate < 24 * 60 * 60 * 1000) {
      return formatDistanceToNow(galerieDate, { addSuffix: true });
    }
    return format(galerieDate, 'd MMM yyyy, hh:mm a');
  };

  return (
    <div>
      <h2>Gestion de la Galerie</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Chargement...</p>}
      {galerie.length === 0 && !loading && !error && <p>Aucun média trouvé.</p>}
      <form className="admin-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="description" placeholder="Description (optionnel)" value={form.description} onChange={handleChange} />
        <input name="media" type="file" accept="image/jpeg,image/png,video/mp4,video/webm" onChange={handleChange} required />
        <button type="submit" disabled={loading}>Ajouter</button>
      </form>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Média</th>
            <th>Description</th>
            <th>Date de création</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {galerie.map(g => (
            <tr key={g._id}>
              <td>
                {g.media && g.mediaType === 'image' && (
                  <img
                    src={`http://localhost:5000/${g.media}`}
                    alt={g.description || 'Galerie'}
                    style={{ width: 40, height: 40, objectFit: "cover", borderRadius: "50%" }}
                  />
                )}
                {g.media && g.mediaType === 'video' && (
                  <video
                    src={`http://localhost:5000/${g.media}`}
                    controls
                    style={{ width: 40, height: 40, objectFit: "cover", borderRadius: "50%" }}
                  />
                )}
              </td>
              <td>{g.description || '-'}</td>
              <td>{formatDate(g.createdAt)}</td>
              <td>
                <button onClick={() => handleDelete(g._id)} disabled={loading}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- Classement CRUD ---
function CrudClassement() {
  const [classement, setClassement] = useState([]);
  const [form, setForm] = useState({ equipe: "", matchsJoues: "", victoires: "", nuls: "", defaites: "", points: "" });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch("http://localhost:5000/api/classement", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401) throw new Error('Non autorisé');
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setClassement(data);
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching classement:', err);
        setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors du chargement du classement : ' + err.message);
        if (err.message === 'Non autorisé') navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const classementData = {
      equipe: form.equipe,
      matchsJoues: parseInt(form.matchsJoues),
      victoires: parseInt(form.victoires),
      nuls: parseInt(form.nuls),
      defaites: parseInt(form.defaites),
      points: parseInt(form.points)
    };

    const token = localStorage.getItem('token');
    const url = editId ? `http://localhost:5000/api/classement/${editId}` : "http://localhost:5000/api/classement";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(classementData)
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const updatedClassement = await res.json();
      if (editId) {
        setClassement(classement.map(c => c._id === editId ? updatedClassement : c));
      } else {
        setClassement([...classement, updatedClassement]);
      }
      setForm({ equipe: "", matchsJoues: "", victoires: "", nuls: "", defaites: "", points: "" });
      setEditId(null);
    } catch (err) {
      console.error('Error submitting classement:', err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de l\'opération : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = item => {
    setForm({
      equipe: item.equipe,
      matchsJoues: item.matchsJoues,
      victoires: item.victoires,
      nuls: item.nuls,
      defaites: item.defaites,
      points: item.points
    });
    setEditId(item._id);
    setError(null);
  };

  const handleDelete = async id => {
    setError(null);
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/classement/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      await res.json();
      setClassement(classement.filter(c => c._id !== id));
    } catch (err) {
      console.error('Error deleting classement:', err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de la suppression : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = date => {
    const updateDate = new Date(date);
    const now = new Date();
    if (now - updateDate < 24 * 60 * 60 * 1000) {
      return formatDistanceToNow(updateDate, { addSuffix: true });
    }
    return format(updateDate, 'd MMM yyyy, HH:mm');
  };

  return (
    <div>
      <h2>Gestion du Classement</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Chargement...</p>}
      {classement.length === 0 && !loading && !error && <p>Aucun classement trouvé.</p>}
      <form className="admin-form" onSubmit={handleSubmit}>
        <input name="equipe" placeholder="Équipe" value={form.equipe} onChange={handleChange} required />
        <input name="matchsJoues" type="number" placeholder="Matchs Joués" value={form.matchsJoues} onChange={handleChange} required />
        <input name="victoires" type="number" placeholder="Victoires" value={form.victoires} onChange={handleChange} required />
        <input name="nuls" type="number" placeholder="Nuls" value={form.nuls} onChange={handleChange} required />
        <input name="defaites" type="number" placeholder="Défaites" value={form.defaites} onChange={handleChange} required />
        <input name="points" type="number" placeholder="Points" value={form.points} onChange={handleChange} required />
        <button type="submit" disabled={loading}>{editId ? "Modifier" : "Ajouter"}</button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ equipe: "", matchsJoues: "", victoires: "", nuls: "", defaites: "", points: "" });
              setError(null);
            }}
            disabled={loading}
          >
            Annuler
          </button>
        )}
      </form>
      <table className="admin-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Équipe</th>
            <th>MJ</th>
            <th>V</th>
            <th>N</th>
            <th>D</th>
            <th>Points</th>
            <th>Dernière Mise à Jour</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {classement.map((c, idx) => (
            <tr key={c._id}>
              <td>{idx + 1}</td>
              <td>{c.equipe}</td>
              <td>{c.matchsJoues}</td>
              <td>{c.victoires}</td>
              <td>{c.nuls}</td>
              <td>{c.defaites}</td>
              <td>{c.points}</td>
              <td>{formatDate(c.updatedAt)}</td>
              <td>
                <button onClick={() => handleEdit(c)} disabled={loading}>✏️</button>
                <button onClick={() => handleDelete(c._id)} disabled={loading}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- Fan Zone CRUD ---
function CrudFanZone() {
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ name: "", message: "" });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch("http://localhost:5000/api/messages", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401) throw new Error('Non autorisé');
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setMessages(data);
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching messages:', err);
        setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors du chargement des messages : ' + err.message);
        if (err.message === 'Non autorisé') navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const messageData = { name: form.name, message: form.message };

    const token = localStorage.getItem('token');
    const url = editId ? `http://localhost:5000/api/messages/${editId}` : "http://localhost:5000/api/messages";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(messageData)
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const savedMessage = await res.json();
      if (editId) {
        setMessages(messages.map(m => m._id === editId ? savedMessage : m));
      } else {
        setMessages([...messages, savedMessage]);
      }
      setForm({ name: "", message: "" });
      setEditId(null);
    } catch (err) {
      console.error('Error submitting message:', err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de l\'opération : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = message => {
    setForm({ name: message.name, message: message.message });
    setEditId(message._id);
    setError(null);
  };

  const handleDelete = async id => {
    setError(null);
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/messages/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) throw new Error('Non autorisé');
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      await res.json();
      setMessages(messages.filter(m => m._id !== id));
    } catch (err) {
      console.error('Error deleting message:', err);
      setError(err.message === 'Non autorisé' ? 'Veuillez vous reconnecter.' : 'Erreur lors de la suppression : ' + err.message);
      if (err.message === 'Non autorisé') navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = date => {
    const messageDate = new Date(date);
    const now = new Date();
    if (now - messageDate < 24 * 60 * 60 * 1000) {
      return formatDistanceToNow(messageDate, { addSuffix: true });
    }
    return format(messageDate, 'd MMM yyyy, HH:mm');
  };

  return (
    <div>
      <h2>Modération Espace Fan</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Chargement...</p>}
      {messages.length === 0 && !loading && !error && <p>Aucun message trouvé.</p>}
      <form className="admin-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Nom" value={form.name} onChange={handleChange} required />
        <textarea name="message" placeholder="Message de soutien" value={form.message} onChange={handleChange} required />
        <button type="submit" disabled={loading}>{editId ? "Modifier" : "Ajouter"}</button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ name: "", message: "" });
              setError(null);
            }}
            disabled={loading}
          >
            Annuler
          </button>
        )}
      </form>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Message</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {messages.map(m => (
            <tr key={m._id}>
              <td>{m.name}</td>
              <td>{m.message}</td>
              <td>{formatDate(m.createdAt)}</td>
              <td>
                <button onClick={() => handleEdit(m)} disabled={loading}>✏️</button>
                <button onClick={() => handleDelete(m._id)} disabled={loading}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- Main Admin Panel ---
const sections = [
  { key: "joueurs", label: "Joueurs", component: <CrudJoueurs /> },
  { key: "matchs", label: "Matchs", component: <CrudMatchs /> },
  { key: "classement", label: "Classement", component: <CrudClassement /> },
  { key: "galerie", label: "Galerie", component: <CrudGalerie /> },
  { key: "fanzone", label: "Espace Fan", component: <CrudFanZone /> },
  { key: "news", label: "Actualités Tendances", component: <CrudTrendingNews /> }
];

function AdminPanel({ onLogout }) {
  const [active, setActive] = useState("joueurs");
  const navigate = useNavigate();

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>Admin</h2>
        <nav>
          <ul>
            {sections.map(sec => (
              <li
                key={sec.key}
                className={active === sec.key ? "active" : ""}
                onClick={() => setActive(sec.key)}
                style={{ cursor: "pointer" }}
              >
                {sec.label}
              </li>
            ))}
            <li
              onClick={async () => {
                await onLogout();
                navigate('/login');
              }}
              style={{ cursor: "pointer", color: "red" }}
            >
              Déconnexion
            </li>
          </ul>
        </nav>
      </aside>
      <main className="admin-main">
        {sections.find(sec => sec.key === active)?.component}
      </main>
    </div>
  );
}

export default AdminPanel;