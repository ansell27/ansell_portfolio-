import { profile } from '../data/content';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[rgb(5_7_13/0.9)] px-4 py-8 text-center text-sm text-muted">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React, Three.js and Tailwind CSS.
      </p>
    </footer>
  );
}
