import { useState } from 'react';

function ActionItems({ actionItems = [], onChange }) {
  const [items, setItems] = useState(actionItems);

  const addItem = () => {
    const newItems = [...items, { task: '', owner: '', dueDate: '', completed: false }];
    setItems(newItems);
    onChange(newItems);
  };

  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
    onChange(newItems);
  };

  const removeItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    onChange(newItems);
  };

  const toggleComplete = (index) => {
    const newItems = [...items];
    newItems[index].completed = !newItems[index].completed;
    setItems(newItems);
    onChange(newItems);
  };

  return (
    <div className="action-items">
      <div className="d-flbl" style={{ marginBottom: 8 }}>
        Action Items
        <span style={{ marginLeft: 8, color: 'var(--d-text3)', fontWeight: 400 }}>
          {items.filter(i => i.completed).length}/{items.length} completed
        </span>
      </div>

      {items.map((item, index) => (
        <div key={index} className="action-item">
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => toggleComplete(index)}
            className="action-checkbox"
          />
          <input
            className="d-fi"
            type="text"
            placeholder="Task description"
            value={item.task}
            onChange={(e) => updateItem(index, 'task', e.target.value)}
            style={{ flex: 1, textDecoration: item.completed ? 'line-through' : 'none' }}
          />
          <input
            className="d-fi"
            type="text"
            placeholder="Owner"
            value={item.owner}
            onChange={(e) => updateItem(index, 'owner', e.target.value)}
            style={{ width: 120 }}
          />
          <input
            className="d-fi"
            type="date"
            value={item.dueDate}
            onChange={(e) => updateItem(index, 'dueDate', e.target.value)}
            style={{ width: 140 }}
          />
          <button
            type="button"
            className="d-ico-btn"
            onClick={() => removeItem(index)}
            title="Remove"
          >
            ×
          </button>
        </div>
      ))}

      <button
        type="button"
        className="d-btn d-btn-secondary d-btn-sm"
        onClick={addItem}
        style={{ marginTop: 8 }}
      >
        + Add Action Item
      </button>
    </div>
  );
}

export default ActionItems;
