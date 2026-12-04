import Reveal from './Reveal';

export default function PageHead({ kicker, title, children }) {
  return (
    <section className="wrap page-head">
      <Reveal>
        <span className="kicker">{kicker}</span>
        <h1>{title}</h1>
        {children && <p className="lead">{children}</p>}
      </Reveal>
    </section>
  );
}
