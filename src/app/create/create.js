// pages/create.js
import { useState } from 'react';

const COMPONENTS = [
  { type: 'text', props: { text: '' } },
  { type: 'image', props: { src: '', alt: '', caption: '' } },
  { type: 'stats', props: { label: '', value: '' } },
  { type: 'card', props: { title: '', description: '' } },
  { type: 'cta', props: { heading: '', subtext: '', buttonText: '', buttonLink: '' } }
];


export default function CreatePage() {
  const [slug, setSlug] = useState('');
  const [components, setComponents] = useState([]);

  const addComponent = (type) => {
    const template = COMPONENTS.find((c) => c.type === type);
    if (template) {
      setComponents([...components, { type, props: { ...template.props } }]);
    }
  };

  const updateProp = (index, key, value) => {
    const updated = [...components];
    updated[index].props[key] = value;
    setComponents(updated);
  };

  const submitPage = async () => {
    if (!slug) return alert("Slug required");
    const res = await fetch('/api/pages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, components }),
    });
    if (res.ok) {
      window.location.href = `/${slug}`;
    } else {
      alert('Error creating page');
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create a New Page</h1>

      <input
        type="text"
        placeholder="Page slug (e.g., my-page)"
        className="border p-2 mb-4 w-full"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
      />

      <div className="mb-4">
        <p className="mb-2 font-semibold">Add components:</p>
        {COMPONENTS.map((c) => (
          <button
            key={c.type}
            className="bg-blue-500 text-white px-3 py-1 mr-2 mb-2 rounded"
            onClick={() => addComponent(c.type)}
          >
            + {c.type}
          </button>
        ))}
      </div>

      {components.map((c, idx) => (
        <div key={idx} className="border p-3 mb-3">
          <h2 className="font-bold mb-2">{c.type}</h2>
          {Object.keys(c.props).map((key) => (
            <input
              key={key}
              type="text"
              placeholder={key}
              className="border p-1 mr-2 mb-2 w-full"
              value={c.props[key]}
              onChange={(e) => updateProp(idx, key, e.target.value)}
            />
          ))}
        </div>
      ))}

      <button
        onClick={submitPage}
        className="bg-green-600 text-white px-6 py-2 rounded"
      >
        Create Page
      </button>
    </div>
  );
}
