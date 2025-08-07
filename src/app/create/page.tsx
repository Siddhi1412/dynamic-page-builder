'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

type BlockType = 'text' | 'image' | 'stats' | 'card' | 'cta';

interface PageBlock {
  type: BlockType;
  props: { [key: string]: string };
}

const CreatePageForm = () => {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [blocks, setBlocks] = useState<PageBlock[]>([]);

  const addBlock = (type: BlockType) => {
    let defaultProps = {};

    switch (type) {
      case 'text':
        defaultProps = { text: '' };
        break;
      case 'image':
        defaultProps = { src: '', alt: '' };
        break;
      case 'stats':
        defaultProps = { label: '', value: '' };
        break;
      case 'card':
        defaultProps = { title: '', description: '' };
        break;
      case 'cta':
        defaultProps = {
          heading: '',
          subtext: '',
          buttonText: '',
          buttonLink: '',
        };
        break;
    }

    const newBlock: PageBlock = { type, props: defaultProps };
    setBlocks([...blocks, newBlock]);
  };

  const handlePropChange = (blockIndex: number, key: string, value: string) => {
    const updatedBlocks = [...blocks];
    updatedBlocks[blockIndex].props[key] = value;
    setBlocks(updatedBlocks);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const slug = title.toLowerCase().replace(/\s+/g, '-');
    const res = await fetch('/api/pages/route', {
      // 👆 changed this line to point to the correct API route
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, components: blocks }),
    });

    if (res.ok) {
      router.push(`/${slug}`);
    } else {
      console.error('Failed to create page');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Create a New Page</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          placeholder="Page Title"
          className="w-full p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="space-x-2">
          {(['text', 'image', 'stats', 'card', 'cta'] as BlockType[]).map((type) => (
            <button
              key={type}
              type="button"
              className="bg-blue-500 text-white px-3 py-1 rounded"
              onClick={() => addBlock(type)}
            >
              Add {type}
            </button>
          ))}
        </div>

        {blocks.map((block, index) => (
          <div key={index} className="border p-4 rounded bg-gray-50">
            <p className="font-semibold capitalize mb-2">{block.type} Block</p>
            {Object.entries(block.props).map(([key, val]) => (
              <input
                key={key}
                type="text"
                placeholder={key}
                value={val}
                onChange={(e) => handlePropChange(index, key, e.target.value)}
                className="w-full p-2 border mb-2"
              />
            ))}
          </div>
        ))}

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Create Page
        </button>
      </form>
    </div>
  );
};

export default CreatePageForm;
