import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

// Private inbox for contact-form messages. Not linked from the menu: open /admin directly.
export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('admin_token') || '');
  const [password, setPassword] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(null);

  const load = useCallback(async () => {
    try {
      setData(await api('/admin/messages', { token }));
      setError('');
    } catch (e) {
      if (e.status === 401) {
        sessionStorage.removeItem('admin_token');
        setToken('');
      }
      setError(e.message);
    }
  }, [token]);

  useEffect(() => {
    if (token) load();
  }, [token, load]);

  const login = async (e) => {
    e.preventDefault();
    try {
      const { token: t } = await api('/admin/login', { method: 'POST', body: { password } });
      sessionStorage.setItem('admin_token', t);
      setToken(t);
      setPassword('');
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleRead = async (m) => {
    await api(`/admin/messages/${m._id}`, { method: 'PATCH', body: { read: !m.read }, token });
    load();
  };
  const remove = async (m) => {
    if (!window.confirm(`Delete the message from ${m.name}?`)) return;
    await api(`/admin/messages/${m._id}`, { method: 'DELETE', token });
    load();
  };
  const openMsg = async (m) => {
    setOpen(open === m._id ? null : m._id);
    if (!m.read) {
      await api(`/admin/messages/${m._id}`, { method: 'PATCH', body: { read: true }, token });
      load();
    }
  };

  if (!token) {
    return (
      <section className="wrap page-head narrow">
        <form className="card form" onSubmit={login}>
          <h1>🔐 Inbox</h1>
          <p className="muted">Enter the admin password to read your contact messages.</p>
          <input className="input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" autoFocus />
          {error && <p className="alert">{error}</p>}
          <button className="btn btn-pink">Sign in</button>
        </form>
      </section>
    );
  }

  return (
    <section className="wrap page-head">
      <div className="row-between">
        <h1>📬 Inbox {data && <span className="count">{data.unread} new</span>}</h1>
        <div className="row">
          <button className="btn btn-sm btn-ghost" onClick={load}>Refresh</button>
          <button className="btn btn-sm" onClick={() => { sessionStorage.removeItem('admin_token'); setToken(''); setData(null); }}>Sign out</button>
        </div>
      </div>
      {error && <p className="alert">{error}</p>}
      {!data ? <p>Loading…</p> : data.messages.length === 0 ? (
        <div className="card empty"><h3>No messages yet</h3><p>When someone uses your contact form, it shows up here.</p></div>
      ) : (
        <div className="inbox">
          {data.messages.map((m) => (
            <div key={m._id} className={`card msg ${m.read ? '' : 'unread'}`}>
              <button className="msg-head" onClick={() => openMsg(m)}>
                <span className="msg-from"><b>{m.name}</b> <span className="muted">&lt;{m.email}&gt;</span></span>
                <span className="msg-subject">{m.subject || m.message.slice(0, 60)}</span>
                <span className="muted small">{new Date(m.createdAt).toLocaleString('en-IN')}</span>
              </button>
              {open === m._id && (
                <div className="msg-body">
                  {m.budget && <span className="chip">{m.budget}</span>}
                  <p>{m.message}</p>
                  <div className="row">
                    <a className="btn btn-sm btn-teal" href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject || 'Your message')}`}>Reply by email</a>
                    <button className="btn btn-sm btn-ghost" onClick={() => toggleRead(m)}>Mark as {m.read ? 'unread' : 'read'}</button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(m)}>Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
