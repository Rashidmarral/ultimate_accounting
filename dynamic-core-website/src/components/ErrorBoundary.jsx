import { Component } from 'react';

// Shows a friendly recovery screen instead of a blank page if something unexpected crashes.
export default class ErrorBoundary extends Component {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  componentDidCatch(e) { console.error(e); }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24, fontFamily: 'sans-serif', background: '#1b1417', color: '#fff' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem' }}>Something went wrong · حدث خطأ ما</h1>
          <p style={{ opacity: 0.8 }}>Please reload the page. · الرجاء إعادة تحميل الصفحة.</p>
          <button onClick={() => location.reload()} style={{ marginTop: 14, padding: '12px 26px', borderRadius: 12, border: 0, background: '#b3262d', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Reload · إعادة التحميل</button>
        </div>
      </div>
    );
  }
}
