import { startTracksContent } from "@/lib/content/start2027";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/Icons";

export function StartTracksSection() {
  return (
    <Section id="trilhas" ariaLabelledBy="start-tracks-heading">
      <SectionHeader
        id="start-tracks-heading"
        title={startTracksContent.heading}
        lead={startTracksContent.lead}
      />

      <div className="start-tracks-grid">
        {startTracksContent.tracks.map((track) => (
          <article key={track.id} className="start-track">
            <h3 className="start-track__title">
              {track.label} · {track.title}
            </h3>
            <p className="start-track__summary">{track.summary}</p>
            <ul className="start-track__list">
              {track.focusPoints.map((point) => (
                <li key={point} className="start-track__item">
                  <CheckIcon />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="start-ecosystem">
        <h3 className="start-ecosystem__heading">
          {startTracksContent.deliverablesTitle}
        </h3>
        <div className="start-ecosystem__grid">
          {startTracksContent.deliverables.map((item) => (
            <div key={item.title} className="start-ecosystem__item">
              <h4 className="start-ecosystem__title">{item.title}</h4>
              <p className="start-ecosystem__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
