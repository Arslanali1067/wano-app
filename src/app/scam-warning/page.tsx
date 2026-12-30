import type { Metadata } from 'next'
import Link from 'next/link'
import s from '@/components/Site.module.css'

export const metadata: Metadata = {
  title: 'Scam warning: Wano never asks for money',
  description:
    'Wano never charges a fee to join, apply, register or become an ambassador. wano.africa, "Wano Afrotech Labs" and "Wano Ground Ambassadors" are not Wano.',
  alternates: { canonical: '/scam-warning' },
  openGraph: {
    title: 'Scam warning: Wano never asks for money | WANO',
    description:
      'Wano never charges a fee to join, apply, register or become an ambassador. Our only website is wanoafrica.com.',
    url: 'https://wanoafrica.com/scam-warning',
    images: [{ url: '/images/og-wano.jpg', width: 1200, height: 630, alt: 'Wano: African videos, films and chat' }],
  },
}

export default function ScamWarningPage() {
  return (
    <section className={s.page}>
      <div className={`container ${s.narrow}`}>
        <p className={s.eyebrow}>Safety notice · 30 December 2026</p>
        <h1 className={s.h1}>Scam warning: Wano never asks for money</h1>

        <p className={s.text}>
          Someone is pretending to be Wano to take money from people, mostly in Uganda. They run a
          fake <strong>&quot;Wano Ground Ambassadors&quot;</strong> programme, tell people they are
          &quot;finalists&quot;, and ask them to pay an &quot;induction fee&quot; (for example UGX 5,000)
          within 48 hours.
        </p>

        <h2 className={s.h2}>These are not Wano</h2>
        <ul className={s.text}>
          <li>The website <strong>wano.africa</strong></li>
          <li>&quot;<strong>Wano Afrotech Labs</strong>&quot; and &quot;<strong>Isba Systems</strong>&quot;</li>
          <li>&quot;<strong>Wano Ground Ambassadors</strong>&quot; or any other paid ambassador programme</li>
          <li>The WhatsApp number <strong>+256 727 225747</strong></li>
        </ul>

        <h2 className={s.h2}>How to know it&apos;s really Wano</h2>
        <ul className={s.text}>
          <li>Wano <strong>never</strong> charges a fee to join, apply, register, be selected or work with us.</li>
          <li>Our only website is <strong>wanoafrica.com</strong>.</li>
          <li>We only email from addresses ending in <strong>@wanoafrica.com</strong>.</li>
          <li>See the full list of <Link href="/official">Wano&apos;s official channels</Link>.</li>
          <li>The Wano app is free on <a href="https://play.google.com/store/apps/details?id=com.wano.app">Google Play</a> and the <a href="https://apps.apple.com/app/wano-app/id6753104927">App Store</a>.</li>
        </ul>

        <h2 className={s.h2}>If someone asked you to pay</h2>
        <ul className={s.text}>
          <li>Don&apos;t send money, and don&apos;t share codes or PINs.</li>
          <li>If you already paid, call your mobile money provider right away and ask them to reverse the payment and block the number.</li>
          <li>Report it to the police, and report the number in WhatsApp (open the chat, tap the number at the top, choose Report).</li>
          <li>Tell us at <a href="mailto:inquiries@wanoafrica.com">inquiries@wanoafrica.com</a> with any screenshots, so we can get it shut down.</li>
        </ul>

        <div className={s.band} style={{ marginTop: 40 }}>
          <p className={s.text}>Not sure if a message is really from Wano? Ask us before you pay anything.</p>
          <Link className={s.btn} href="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  )
}
