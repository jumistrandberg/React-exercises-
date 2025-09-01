import { useState } from 'react';

const Hej = () => {
  const [name, setName] = useState("");

  const handleChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div>
      <h1>Hej {name}</h1>
      <input 
        type="text" 
        value={name} 
        onChange={handleChange} 
        placeholder="Type your name..." 
      />
    </div>
  );
}

export default Hej;
