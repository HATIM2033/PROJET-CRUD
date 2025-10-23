import React, { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  const addTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEdit = (id) => {
    const todo = todos.find(t => t.id === id);
    setEditingId(id);
    setEditingTitle(todo.title);
  };

  const handleSave = () => {
    setTodos(todos.map(todo => 
      todo.id === editingId ? { ...todo, title: editingTitle } : todo
    ));
    setEditingId(null);
    setEditingTitle('');
  };

  const filteredTodos = todos.filter(todo =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo(title);
    setTitle('');
};

return(<div style={{ maxWidth: 400, margin: '50px auto', textAlign: 'center' }}>
      <h1>Mes Tâches</h1>

      <input
        type="text"
        placeholder="Chercher une tâche..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: 10, width: '100%', padding: 8 }}
      />

      <form onSubmit={handleAddSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nouvelle tâche..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: '70%', padding: 8 }}
        />
        <button type="submit" style={{ padding: '8px 12px', marginLeft: 8 }}>Ajouter</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredTodos.map(todo => (
          <li key={todo.id} style={{ marginBottom: 10 }}>
            {editingId === todo.id ? (
              <>
                <input 
                  type="text" 
                  value={editingTitle} 
                  onChange={(e) => setEditingTitle(e.target.value)} 
                  style={{ padding: 6, width: '60%' }}
                />
                <button onClick={handleSave} style={{ marginLeft: 8 }}>Sauvegarder</button>
              </>
              ):(<>
                {todo.title}
                <button onClick={() => handleDelete(todo.id)} style={{ marginLeft: 8 }}>Supprimer</button>
                <button onClick={() => handleEdit(todo.id)} style={{ marginLeft: 8 }}>Modifier</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;