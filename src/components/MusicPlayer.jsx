export default function MusicPlayer() {
  return (
    <section id="music" aria-labelledby="music-heading" className="music">
      <div className="music__inner">
        <div>
          <p className="section-label">Listen</p>
          <h2 id="music-heading">Curated tracks for your late-night soundtrack</h2>
          <p>
            Stream a handpicked playlist featuring Jacob&apos;s latest releases,
            live reworks, and collaborations. Update your queue and discover the
            textures that define his sound.
          </p>
        </div>
        <div className="music__player" role="region" aria-label="Spotify playlist">
          <iframe
            src="https://open.spotify.com/embed/playlist/37i9dQZF1DX4WYpdgoIcn6?utm_source=generator"
            width="100%"
            height="380"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Spotify playlist: Jacob Beck essentials"
          />
        </div>
      </div>
    </section>
  );
}
