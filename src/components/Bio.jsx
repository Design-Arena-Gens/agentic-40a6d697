const highlights = [
  {
    title: "Genre Fusion",
    description:
      "Seamlessly weaves neo-soul vocals with downtempo electronic layers and cinematic strings.",
  },
  {
    title: "Global Recognition",
    description:
      "Featured on Chill Vibes and Late Night Sessions playlists, with sold-out shows in 12 cities.",
  },
  {
    title: "Collaborations",
    description:
      "Worked alongside Grammy-winning producers and international session musicians.",
  },
];

export default function Bio() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bio">
      <div className="bio__inner">
        <div className="bio__copy">
          <p className="section-label">About Jacob</p>
          <h2 id="about-heading">Soulful storytelling for nocturnal hearts</h2>
          <p>
            Jacob Beck crafts evocative soundscapes that shimmer between dreamlike
            ambience and pulse-driven beats. His performances are intimate yet
            electrifying, pairing analog synths with live instruments to create
            a textured, cinematic experience.
          </p>
          <p>
            After emerging from the underground club scene, Jacob&apos;s latest
            album &ldquo;Echoes of Midnight&rdquo; chronicles life on the road and the
            stories gathered along the way. Each track invites listeners to slow
            down, breathe deeply, and travel somewhere new.
          </p>
        </div>
        <ul className="bio__highlights" aria-label="Musical highlights">
          {highlights.map((highlight) => (
            <li key={highlight.title}>
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
