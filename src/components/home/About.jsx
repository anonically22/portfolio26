import React from 'react';
import Heading from '../common/Heading.jsx';

export default function About() {
  return (
    <div className="flex flex-col gap-12">
      <Heading title="About" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col gap-6">
          <p className="text-lg opacity-80 max-w-md">
            About description placeholder. This area will contain a brief introduction or bio about the author, their background, and current focus.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex flex-col">
              <span className="text-2xl font-medium">05+</span>
              <span className="text-sm opacity-60">Years Experience</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-medium">20+</span>
              <span className="text-sm opacity-60">Projects</span>
            </div>
          </div>
        </div>
        <div className="aspect-[4/5] bg-neutral-800 rounded md:ml-auto w-full md:w-3/4 flex items-center justify-center">
          <span className="opacity-30 text-sm">Portrait Placeholder</span>
        </div>
      </div>
    </div>
  );
}
