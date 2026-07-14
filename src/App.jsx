import { useState } from "react";

import Layout from "./components/Layout/Layout";
import LoadingScreen from "./components/Loading/LoadingScreen";
import MusicPlayer from "./components/Music/MusicPlayer";

import Hero from "./components/Hero/Hero";
import Letter from "./components/Letter/Letter";
import Gallery from "./components/Gallery/Gallery";
import Timeline from "./components/Timeline/Timeline";
import Cake from "./components/Cake/Cake";
import Finale from "./components/Finale/Finale";

export default function App() {

  const [started, setStarted] = useState(false);

  return (
    <Layout>

      <MusicPlayer play={started} />

      {!started ? (
        <LoadingScreen onStart={() => setStarted(true)} />
      ) : (
        <>
          <Hero />
          <Letter />
          <Gallery />
          <Timeline />
          <Cake />
          <Finale />
        </>
      )}

    </Layout>
  );
}