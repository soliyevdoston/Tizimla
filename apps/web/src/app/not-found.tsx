import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="uz">
      <body style={{ background: '#0F0907', color: '#ECE5D3', fontFamily: 'Georgia, serif', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '0 24px' }}>
          <p style={{ fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase', color: '#A8957A', marginBottom: '24px' }}>404</p>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', fontStyle: 'italic', fontWeight: 400, lineHeight: 0.95, marginBottom: '24px' }}>
            Sahifa<br />topilmadi.
          </h1>
          <p style={{ fontSize: '18px', color: '#A8957A', marginBottom: '40px', maxWidth: '400px', margin: '0 auto 40px' }}>
            Bu sahifa mavjud emas yoki ko'chirilgan.
          </p>
          <Link
            href="/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#A56A3A', color: '#0F0907', borderRadius: '999px', padding: '14px 28px', fontSize: '15px', fontFamily: 'system-ui, sans-serif', textDecoration: 'none', fontWeight: 500 }}
          >
            Bosh sahifaga qaytish
          </Link>
        </div>
      </body>
    </html>
  );
}
