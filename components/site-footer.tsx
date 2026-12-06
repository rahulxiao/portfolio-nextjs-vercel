export const EMAIL = "rahulbiswasaiub@gmail.com";
export const GITHUB = "https://github.com/rahulxiao";
export const LINKEDIN = "https://www.linkedin.com/in/rahul-biswas-6a2993232/";

export function SiteFooter() {
  return (
    <footer className="wrap border-t border-line mt-24 py-8 flex flex-wrap items-center justify-between gap-4">
      <span className="label">© 2026 Rahul Biswas</span>
      <div className="flex gap-6">
        <a className="label hover:text-accent transition-colors" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="label hover:text-accent transition-colors" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="label hover:text-accent transition-colors" href={`mailto:${EMAIL}`}>Email</a>
        <a className="label hover:text-accent transition-colors" href="/resume.pdf">Resume</a>
      </div>
    </footer>
  );
}
