import React from 'react';
import Heading from '../common/Heading.jsx';
import PhotoPreview from '../common/PhotoPreview.jsx';

export default function Photography() {
  return (
    <div className="flex flex-col gap-12">
      <Heading title="Photography" description="A selection of recent captures." />
      <PhotoPreview />
    </div>
  );
}
