import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/LegalText'

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the WANO Terms of Service governing your use of the WANO platform and app services.",
  alternates: {
    canonical: "/terms-of-service",
  },
}

const intro: string[] = [
  "These Terms of Service (\"Terms\") govern your use of the Wano app, website and related services (\"Wano\"). By using Wano, you agree to these Terms, our [Community Guidelines](/community-guidelines) and our [Privacy Policy](/privacy)."
]

const sections: LegalSection[] = [
  {
    "title": "Who can use Wano",
    "blocks": [
      {
        "ul": [
          "You must be at least 13 years old.",
          "If you are under the age of adulthood where you live, you need a parent or guardian's permission.",
          "Some features are only available to people 18 or older with a known date of birth, such as messages, groups and filming Show me requests. This protects teens. Please give your real date of birth.",
          "You may not use Wano if we have banned you, or if the law where you live forbids it."
        ]
      }
    ]
  },
  {
    "title": "Your account",
    "blocks": [
      {
        "p": "You are responsible for your account and everything done with it. Give accurate information, keep your sign-in details private, and tell us if you think someone else is using your account. Wano will never ask for your password or a sign-in code."
      }
    ]
  },
  {
    "title": "Your content",
    "blocks": [
      {
        "p": "You keep ownership of what you create and post. By posting, you give Wano a worldwide, non-exclusive, royalty-free licence to host, store, show, share, adapt for different screens and networks, and distribute your content in Wano and on our website, and to use it to promote Wano. This licence ends when you delete the content, except where it has been shared by others, is needed for legal reasons, or is kept as evidence of harm."
      },
      {
        "p": "Only post content you have the right to post. You are responsible for it."
      }
    ]
  },
  {
    "title": "Rules for using Wano",
    "blocks": [
      {
        "p": "Follow the law and our Community Guidelines. In particular, do not:"
      },
      {
        "ul": [
          "post or ask for sexual content involving anyone under 18, or contact young people for sexual purposes;",
          "harass, threaten, bully or exploit anyone;",
          "scam people, ask for money under false pretences, or impersonate anyone;",
          "share someone's private information or intimate images without consent;",
          "spam, use bots, or manipulate views, likes, follows or rankings;",
          "try to break, overload or get around Wano's security or limits."
        ]
      }
    ]
  },
  {
    "title": "Groups",
    "blocks": [
      {
        "p": "Anyone 18 or older can create a group and becomes its admin. Group admins choose who joins (by default they approve each person), can remove people and delete messages, and are expected to keep their group within our rules. Wano can act on any group, member or message that breaks these Terms, including closing the group. Never send money to someone because of a group message; report it instead."
      }
    ]
  },
  {
    "title": "Show me requests",
    "blocks": [
      {
        "p": "Show me requests must be about places, events and everyday life. They must not ask for a person's home, body, private details, or anything that breaks our rules. Creators choose whether to take requests and must respect the people they film. Filming a request does not mean Wano will pay you."
      }
    ]
  },
  {
    "title": "Points, badges, challenges and creator programmes",
    "blocks": [
      {
        "p": "Points, badges, levels and challenge rankings have no cash value and cannot be sold or exchanged, unless Wano says otherwise in writing. Any paid partnership or payment is agreed separately before the work begins, and those agreed terms apply."
      }
    ]
  },
  {
    "title": "What happens if you break the rules",
    "blocks": [
      {
        "p": "We may remove or hide content, limit features, or suspend or ban accounts that break these Terms or our Community Guidelines. Usually we start with a warning, then a time limit on posting, commenting or messaging, then suspension, then a ban. Serious harm, especially to children, can lead straight to suspension or a ban and, where the law requires, a report to the authorities. You can appeal each decision once, from the app or through our Contact page."
      }
    ]
  },
  {
    "title": "Messages and emails from us",
    "blocks": [
      {
        "p": "We send account messages, such as sign-in codes, safety notices and decisions about your account. We may also send occasional updates about Wano; you can unsubscribe from those at any time."
      }
    ]
  },
  {
    "title": "Changes to Wano",
    "blocks": [
      {
        "p": "We may add, change or remove features at any time, and switch features on or off for some or all people."
      }
    ]
  },
  {
    "title": "Ending your use of Wano",
    "blocks": [
      {
        "p": "You can delete your account at any time from your Profile in the app. We may suspend or end your access if you break these Terms, if we must by law, or to protect people."
      }
    ]
  },
  {
    "title": "Disclaimers and limits of liability",
    "blocks": [
      {
        "p": "Wano is provided \"as is\" and \"as available\". To the extent the law allows, we are not liable for indirect, incidental or consequential losses, or for content posted by other people. Nothing in these Terms limits rights you have under consumer law that cannot be limited."
      }
    ]
  },
  {
    "title": "Governing law",
    "blocks": [
      {
        "p": "These Terms are governed by the laws of the jurisdiction in which Wano operates, without regard to conflict of law principles, except where the law where you live gives you other rights."
      }
    ]
  },
  {
    "title": "Changes to these Terms",
    "blocks": [
      {
        "p": "We will update the date at the top when these Terms change, and tell you about important changes in the app or by email. If you keep using Wano after a change takes effect, the new Terms apply."
      }
    ]
  },
  {
    "title": "Contact",
    "blocks": [
      {
        "p": "Questions about these Terms: [legal@wanoafrica.com](mailto:legal@wanoafrica.com)"
      }
    ]
  }
]

export default function TermsOfServicePage() {
  return <LegalPage title="Terms of Service" updated="Last updated: December 17, 2026" intro={intro} sections={sections} />
}
