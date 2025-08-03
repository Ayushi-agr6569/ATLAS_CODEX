import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function NasaPicture() {
  const [apod, setApod] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/nasa/apod')
      .then((res) => setApod(res.data))
      .catch((err) => console.error("Failed to load APOD", err));
  }, []);

  if (!apod) return <p>Loading NASA Image...</p>;

  return (
    <div style={{ textAlign: 'center', padding: '2rem', color: '#fff', backgroundColor: '#111' }}>
      <h2>{apod.title}</h2>
      <img
        src={apod.url}
        alt={apod.title}
        style={{ maxWidth: '90%', borderRadius: '10px', boxShadow: '0 0 15px #0ff' }}
      />
      <p style={{ maxWidth: '700px', margin: '2rem auto', fontSize: '1.1rem' }}>
        {apod.explanation}
      </p>
      {apod.copyright &&
        <p><i>© {apod.copyright}</i></p>
      }
    </div>
  );
}
