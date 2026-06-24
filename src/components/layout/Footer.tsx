import { profile } from "../../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-4 py-8 text-center">
      <p className="text-sm text-[var(--text-muted)]">
        © {new Date().getFullYear()}{" "}
        <span style={{ fontFamily: "var(--font-display)" }}>{profile.name}</span>
      </p>
    </footer>
  );
}
