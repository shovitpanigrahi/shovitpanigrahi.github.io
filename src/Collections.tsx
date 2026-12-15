import { degrees } from "./content";
import { Knowledge } from "./Knowledge";
import { CertificateGallery } from "./CertificateGallery";
import { AnimatedSection } from "./ui";
export function Collections() {
  return (
    <>
      <AnimatedSection index={3}>
        <h3 className="gallery-heading">Explore my credentials.</h3>
        <CertificateGallery />
        <div className="academic">
          <div>
            <small>Academic background</small>
            <h3>
              Back to the <span className="accent-text">books.</span>
            </h3>
            <p>
              It started with computer science. Curiosity about security and the
              laws that govern technology took it a little further.
            </p>
          </div>
          <ul>
            {degrees.map(([degree, school, year]) => (
              <li key={degree}>
                <div>
                  <strong>{degree}</strong>
                  <br />
                  {school}
                </div>
                <span>{year}</span>
              </li>
            ))}
          </ul>
        </div>
      </AnimatedSection>
      <AnimatedSection index={4}>
        <Knowledge />
      </AnimatedSection>
    </>
  );
}
