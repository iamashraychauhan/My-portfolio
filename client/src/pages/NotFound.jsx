import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="wrap page-head center">
      <h1 className="huge">4<span className="hl hl-pink">0</span>4</h1>
      <p className="lead">This page wandered off. Let's get you back.</p>
      <Link to="/" className="btn btn-yellow big">Take me home</Link>
    </section>
  );
}
