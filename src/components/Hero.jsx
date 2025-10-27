import Image from "next/image";

const streamingPlatforms = [
  {
    name: "Listen on Spotify",
    href: "https://open.spotify.com/artist/3Q4G0n9TPJr2dB2yjCwYVY",
    className: "btn",
  },
  {
    name: "Listen on Apple Music",
    href: "https://music.apple.com/us/artist/kalidasa/1458472076",
    className: "btn secondary",
  },
];

export default function Hero() {
  return (
    <header className="hero" role="banner">
      <div className="hero__inner">
        <div className="hero__copy" aria-labelledby="hero-heading">
          <p className="hero__eyebrow">New Album Out Now</p>
          <h1 id="hero-heading">Echoes of Midnight by Jacob Beck</h1>
          <p className="hero__lead">
            A cinematic blend of ambient textures, soulful vocals, and pulsating
            rhythms. Dive into a sonic journey inspired by moonlit drives and
            late-night studio sessions.
          </p>
          <div className="hero__cta" role="group" aria-label="Primary streaming links">
            {streamingPlatforms.map((platform) => (
              <a
                key={platform.name}
                className={platform.className}
                href={platform.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {platform.name}
              </a>
            ))}
          </div>
        </div>
        <div className="hero__art">
          <div className="hero__art-frame">
            <Image
              src="/images/album-art.svg"
              alt="Echoes of Midnight album artwork"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 400px"
            />
          </div>
          <span className="hero__badge">Stream the full album</span>
        </div>
      </div>
    </header>
  );
}
