import { usePageReveal } from '../lib/usePageReveal';
import { useMeta } from '../lib/useMeta';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { ProgrammeSection } from '../sections/ProgrammeSection';
import { SoundSection } from '../sections/SoundSection';
import { ArtistsSection } from '../sections/ArtistsSection';
import { CollectiveSection } from '../sections/CollectiveSection';
import { ArchiveStrip } from '../sections/ArchiveStrip';
import { MerchSection } from '../sections/MerchSection';

export default function Home() {
  useMeta(
    'SUBSCHEMATIC COLLECTIVE — Sound for the Spaces Between. Marrakech.',
    'An independent electronic music collective from Marrakech. Programme, transmissions, artists and archive. Sound, atmosphere, selection and shared energy.',
  );
  usePageReveal([]);

  return (
    <>
      <Hero />
      <Marquee />
      <ProgrammeSection />
      <SoundSection />
      <ArtistsSection />
      <CollectiveSection />
      <ArchiveStrip />
      <MerchSection />
    </>
  );
}
