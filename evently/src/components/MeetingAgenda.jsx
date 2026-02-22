import { useState } from 'react';

function MeetingAgenda({ agenda = [], onChange }) {
  const [items, setItems] = useState(agenda);

  const addItem = () => {
    const newItems = [...items, { topic: '', duration: 10 }];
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

  const totalDuration = items.reduce((sum, item) => sum + (parseInt(item.duration) || 0), 0);

  return (
    <div className="meeting-agenda">
      <div className="d-flbl" style={{ marginBottom: 8 }}>
        Meeting Agenda
        <span style={{ marginLeft: 8, color: 'var(--d-text3)', fontWeight: 400 }}>
          Total: {totalDuration} min
        </span>
      </div>
      
      {items.map((item, index) => (
        <div key={index} className="agenda-item">
          <input
            className="d-fi"
            type="text"
            placeholder="Topic"
            value={item.topic}
            onChange={(e) => updateItem(index, 'topic', e.target.value)}
            style={{ flex: 1 }}
          />
          <input
            className="d-fi"
            type="number"
            placeholder="Min"
            value={item.duration}
            onChange={(e) => updateItem(index, 'duration', e.target.value)}
            style={{ width: 70 }}
            min="1"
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
        + Add Agenda Item
      </button>
    </div>
  );
}

export default MeetingAgenda;
