import React, { useState } from 'react';
import Hero from './components/Hero';
import Couple from './components/Couple';
import Details from './components/Details';
import ThankYou from './components/ThankYou';
import MusicPlayer from './components/MusicPlayer';
import DoorCover from './components/DoorCover';

function App() {
  const [doorOpen, setDoorOpen] = useState(false);
  return (
    <div className="bg-proyal-dark font-sans text-proyal-cream w-full min-h-screen overflow-hidden selection:bg-proyal-red selection:text-proyal-cream">
      {!doorOpen && <DoorCover onOpen={() => setDoorOpen(true)} />}
      <MusicPlayer />
      <Hero />
      <Couple />
      <Details />
      <ThankYou />
    </div>
  );
}

export default App;
