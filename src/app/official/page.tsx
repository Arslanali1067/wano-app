import type { Metadata } from 'next'
import Link from 'next/link'
import s from '@/components/Site.module.css'

export const metadata: Metadata = {
  title: "Wano's official channels",
  description:
    "The only website, email addresses, apps and accounts that are really Wano. Anything else using Wano's name is not us.",
  alternates: { canonical: '/official' },
  openGraph: {
    title: "Wano's official channels | WANO",
    description: "The only website, email addresses, apps and accounts that are really Wano.",
    url: 'https://wanoafrica.com/official',
    images: [{ url: '/images/og-wano.jpg', width: 1200, height: 630, alt: 'Wano: African videos, films and chat' }],
  },
}

const emails: { address: string; use: string }[] = [
  { address: 'inquiries@wanoafrica.com', use: 'General questions, and to check whether a message is really from Wano' },
  { address: 'creators@wanoafrica.com', use: 'Creators' },
  { address: 'partnerships@wanoafrica.com', use: 'Brands and partners' },
  { address: 'wanotv@wanoafrica.com', use: 'Filmmakers and Wano TV' },
  { address: 'privacy@wanoafrica.com', use: 'Your data and privacy' },
  { address: 'mailer@wanoafrica.com', use: 'Sends sign-in codes and Wano emails' },
]

export default function OfficialPage() {
  return (
    <section className={s.page}>
      <div className={`container ${s.narrow}`}>
        <p className={s.eyebrow}>Safety</p>
        <h1 className={s.h1}>Wano&apos;s official channels</h1>
        <p className={s.text}>
          These are the only places that are really Wano. If something uses Wano&apos;s name and isn&apos;t
          listed here, it isn&apos;t us. Wano never asks for money to join, apply, register or become an
          ambassador.
        </p>

        <h2 className={s.h2}>Website</h2>
        <p className={s.text}>
          <strong>wanoafrica.com</strong> is our only website. Look-alike addresses such as wano.africa are
          not Wano.
        </p>

        <h2 className={s.h2}>App</h2>
        <p className={s.text}>
          &quot;Wano: African Videos &amp; Culture&quot;, free on{' '}
          <a href="https://play.google.com/store/apps/details?id=com.wano.app">Google Play</a> and the{' '}
          <a href="https://apps.apple.com/app/wano-app/id6753104927">App Store</a>. Don&apos;t install Wano from
          anywhere else.
        </p>

        <h2 className={s.h2}>Email</h2>
        <p className={s.text}>All Wano email comes from addresses ending in <strong>@wanoafrica.com</strong>.</p>
        <ul className={s.text}>
          {emails.map((e) => (
            <li key={e.address}>
              <a href={`mailto:${e.address}`}>{e.address}</a>: {e.use}
            </li>
          ))}
        </ul>

        <h2 className={s.h2}>Social media</h2>
        <p className={s.text}>Only these accounts are Wano. Copies with similar names are not us.</p>
        <ul className={s.text}>
          <li>
            Instagram: <a href="https://www.instagram.com/wanoapp/">@wanoapp</a>
          </li>
          <li>
            TikTok: <a href="https://www.tiktok.com/@wanoapp1">@wanoapp1</a>
          </li>
          <li>
            X: <a href="https://x.com/wanoapp">@wanoapp</a>
          </li>
          <li>
            YouTube: <a href="https://www.youtube.com/@wano-app">@wano-app</a>
          </li>
        </ul>

        <h2 className={s.h2}>WhatsApp and phone</h2>
        <p className={s.text}>
          Wano does not recruit anyone by WhatsApp or phone, and has no &quot;ambassador&quot; or
          &quot;agent&quot; programme that charges a fee. If a number messages you in Wano&apos;s name asking
          for money, it is a scam.
        </p>

        <div className={s.band} style={{ marginTop: 40 }}>
          <p className={s.text}>
            Not sure? Ask us at <a href="mailto:inquiries@wanoafrica.com">inquiries@wanoafrica.com</a> before you
            pay anything, and read our <Link href="/scam-warning">scam warning</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}
