export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer__inner">
        <p>&copy; {new Date().getFullYear()} Jacob Beck Music. All rights reserved.</p>
        <a href="#top" className="footer__top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
