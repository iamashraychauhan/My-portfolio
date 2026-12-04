import app from './app.js';

// The database connects on first use (contact form / admin), so the site and the
// GitHub-powered pages work even before MongoDB is set up.
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
