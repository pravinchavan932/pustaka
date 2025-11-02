"use client";
import EmblaCarousel from "@/components/EmblaCarousel/EmblaCarousel";
import '@/embla.css';
const OPTIONS = { align: 'start' }
const SLIDE_COUNT = 5
const SLIDES = Array.from(Array(SLIDE_COUNT).keys())

export default function Home() {
  return (
    <div className="p-8">
      <EmblaCarousel slides={SLIDES} options={OPTIONS} />
      <EmblaCarousel slides={SLIDES} options={OPTIONS} />
      <EmblaCarousel slides={SLIDES} options={OPTIONS} />
      <EmblaCarousel slides={SLIDES} options={OPTIONS} />
    </div>
  );
}
