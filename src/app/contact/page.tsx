import type { Metadata } from 'next'
import EasyAccessSection from '@/components/EasyAccessSection'
import CTASection from '@/components/CTASection'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with WANO. Contact our team for general inquiries, partnerships, or creator support.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | WANO',
    description:
      'Get in touch with WANO. Contact our team for general inquiries, partnerships, or creator support.',
    url: 'https://wanoafrica.com/contact',
    images: [{ url: '/images/og-wano.jpg', width: 1200, height: 630, alt: 'Wano: African videos, films and chat' }],
  },
}


export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <section className="section padding-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Contact Us</h1>
          <p>
            Have a question, partnership idea, or creator inquiry? Reach out and we&apos;ll get
            back to you.
          </p>
          <p style={{ marginTop: 12 }}>
            <strong>Wano never asks for money</strong> to join, apply or become an ambassador.{' '}
            <Link href="/scam-warning">Read our scam warning</Link>.
          </p>
        </div>
      </section>

      {/* Left image / right contact form (contact-specific variant) */}
      <EasyAccessSection variant="contact" />

      {/* Contact emails boxes */}
      <section className="section padding-section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 24,
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                border: '1px solid var(--border-light)',
                borderRadius: 12,
                padding: '16px 20px',
                backgroundColor: 'var(--background-light)',
                flex: 1,
                minWidth: 180,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '999px',
                  background:
                    'linear-gradient(135deg, rgba(115,189,140,0.3), rgba(227,128,40,0.3))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 14 }}>✉️</span>
              </span>
              <p style={{ margin: 0 }}>
                <strong>For general inquiries:</strong>
                <br />
                <a href="mailto:inquiries@wanoafrica.com">inquiries@wanoafrica.com</a>
              </p>
            </div>
            <div
              style={{
                border: '1px solid var(--border-light)',
                borderRadius: 12,
                padding: '16px 20px',
                backgroundColor: 'var(--background-light)',
                flex: 1,
                minWidth: 180,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '999px',
                  background:
                    'linear-gradient(135deg, rgba(115,189,140,0.3), rgba(227,128,40,0.3))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 14 }}>✉️</span>
              </span>
              <p style={{ margin: 0 }}>
                <strong>For partnerships:</strong>
                <br />
                <a href="mailto:partnerships@wanoafrica.com">partnerships@wanoafrica.com</a>
              </p>
            </div>
            <div
              style={{
                border: '1px solid var(--border-light)',
                borderRadius: 12,
                padding: '16px 20px',
                backgroundColor: 'var(--background-light)',
                flex: 1,
                minWidth: 180,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '999px',
                  background:
                    'linear-gradient(135deg, rgba(115,189,140,0.3), rgba(227,128,40,0.3))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 14 }}>✉️</span>
              </span>
              <p style={{ margin: 0 }}>
                <strong>For creators:</strong>
                <br />
                <a href="mailto:creators@wanoafrica.com">creators@wanoafrica.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + footer (footer comes from layout) */}
      <CTASection />
    </>
  )
}

