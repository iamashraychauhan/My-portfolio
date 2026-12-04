import { skillGroups } from '../data/profile';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';

const label = (n) => (n >= 85 ? 'Strong' : n >= 70 ? 'Confident' : n >= 55 ? 'Comfortable' : 'Learning');

export default function Skills() {
  return (
    <>
      <PageHead kicker="Skills" title={<>My <span className="hl hl-purple">toolkit</span></>}>
        The languages, frameworks and tools I use to take projects from a blank editor to a live URL.
      </PageHead>
      <section className="wrap grid-2">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 80} className={`card skill-card`}>
            <h3><span className={`dot-big bg-${g.color}`} />{g.title}</h3>
            <ul className="skill-list">
              {g.skills.map((s) => (
                <li key={s.name}>
                  <div className="row-between"><span>{s.name}</span><span className="muted small">{label(s.level)}</span></div>
                  <div className="meter"><span className={`bg-${g.color}`} style={{ '--w': `${s.level}%` }} /></div>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </section>
    </>
  );
}
