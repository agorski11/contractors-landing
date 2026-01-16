import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'JobLine AI - Never Miss a Call While You\'re On the Job'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 48,
          background: 'linear-gradient(135deg, #0891b2 0%, #164e63 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          padding: '40px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'white',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '20px',
              color: '#0891b2',
              fontWeight: 'bold',
              fontSize: '48px',
            }}
          >
            J
          </div>
          <span style={{ fontSize: '56px', fontWeight: 'bold' }}>
            JobLine AI
          </span>
        </div>
        <div
          style={{
            fontSize: '36px',
            textAlign: 'center',
            maxWidth: '900px',
            lineHeight: 1.3,
            marginBottom: '30px',
          }}
        >
          Never Miss a Call While You&apos;re On the Job
        </div>
        <div
          style={{
            display: 'flex',
            gap: '40px',
            fontSize: '24px',
            opacity: 0.9,
          }}
        >
          <span>24/7 Call Answering</span>
          <span>•</span>
          <span>Instant Booking</span>
          <span>•</span>
          <span>Lead Qualification</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
