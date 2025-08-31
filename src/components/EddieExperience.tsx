"use client";

import { useState } from 'react';
import { ModelBuilder } from '@/components/ModelBuilder';
import EddieChat from '@/components/EddieChat';
import { ModelWeights } from '@/lib/firebase'; // Import the type from your firebase lib

// This component wraps the interactive parts of the page and manages their shared state.
export function EddieExperience() {
  // The shared state for the model weights. Initialized to our default.
  const [modelWeights, setModelWeights] = useState<ModelWeights>({
    speed: 30,
    pace: 20,
    class: 15,
    form: 15,
    trainer: 10,
    trip: 10,
  });

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
      {/* The ModelBuilder receives the current weights and the function to update them.
      */}
      <ModelBuilder 
        weights={modelWeights} 
        onWeightsChange={setModelWeights} 
      />

      {/* Your EddieChat component receives the current weights to pass to the cloud function.
      */}
      <EddieChat modelWeights={modelWeights} />
    </div>
  );
}