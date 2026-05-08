import { useState } from 'react';

function LiveForm() {
  const [name, setName] = useState('');

  return (
    <div className="form-box">
      <label className="form-label" htmlFor="name-input">
        Enter your name
      </label>

      <input
        id="name-input"
        type="text"
        className="form-input"
        placeholder="Type your name here..."
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <div className={`live-display ${!name ? 'empty' : ''}`}>
        {name ? (
          <>👋 Hello, <strong>{name}</strong>!</>
        ) : (
          <>⬆️ Start typing to see your name here.</>
        )}
      </div>
    </div>
  );
}

export default LiveForm;
