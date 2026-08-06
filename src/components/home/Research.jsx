import React from 'react';
import Heading from '../common/Heading.jsx';
import researchData from '../../data/research.json';

export default function Research() {
  return (
    <div className="flex flex-col gap-12">
      <Heading title="Research & Writing" description="Articles and technical explorations." />
      <div className="flex flex-col gap-4">
        {researchData.map(item => (
          <div key={item.id} className="flex justify-between items-baseline py-4 border-b border-neutral-800 last:border-b-0">
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-medium">{item.title}</h3>
              <p className="text-sm opacity-60">{item.summary}</p>
            </div>
            <span className="text-sm opacity-40 ml-4 whitespace-nowrap">{item.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
