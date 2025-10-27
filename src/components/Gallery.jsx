import Image from "next/image";

const galleryImages = [
  {
    src: "/images/gallery/live-1.svg",
    alt: "Jacob Beck performing live under teal lights",
  },
  {
    src: "/images/gallery/live-2.svg",
    alt: "Close-up of Jacob playing synthesizer in studio",
  },
  {
    src: "/images/gallery/live-3.svg",
    alt: "Wide shot of a crowd during Jacob Beck concert",
  },
  {
    src: "/images/gallery/live-4.svg",
    alt: "Jacob collaborating with guitarist backstage",
  },
  {
    src: "/images/gallery/live-5.svg",
    alt: "Spotlight on Jacob singing with microphone",
  },
  {
    src: "/images/gallery/live-6.svg",
    alt: "Jacob Beck adjusting analog synth knobs",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="gallery">
      <div className="gallery__inner">
        <div className="gallery__copy">
          <p className="section-label">Gallery</p>
          <h2 id="gallery-heading">Moments from the road and the studio</h2>
          <p>
            Step backstage, into the crowd, and across the stage lights with a curated glimpse into Jacob&apos;s live shows and creative sessions.
          </p>
        </div>
        <div className="gallery__grid">
          {galleryImages.map((image) => (
            <figure key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={750}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 300px"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
