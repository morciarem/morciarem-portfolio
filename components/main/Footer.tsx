import Container from "@/components/layout/Container";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <a href="#home" className="site-footer__top-link">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </Container>
    </footer>
  );
}