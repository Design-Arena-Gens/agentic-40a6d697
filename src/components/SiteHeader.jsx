export default function SiteHeader() {
  const navItems = [
    { href: "#about", label: "About" },
    { href: "#music", label: "Music" },
    { href: "#tour", label: "Tour" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className="site-header" aria-label="Main">
      <div className="site-header__inner">
        <a className="site-header__brand" href="#top">
          Jacob Beck
        </a>
        <ul className="site-header__nav">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
