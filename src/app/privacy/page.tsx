import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/LegalText'

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the WANO Privacy Policy to understand how we collect, protect, and use your personal information, including Find friends, Groups, Show me, connecting TikTok and update emails.",
  alternates: {
    canonical: "/privacy",
  },
}

const intro: string[] = [
  "Wano (\"we\", \"our\", \"us\") is a global short-video platform rooted in African culture, connecting Africa, the diaspora and communities worldwide. This policy explains what information we collect when you use the Wano app, website and services, how we use it, who we share it with, and the choices you have.",
  "We do not sell your personal data."
]

const sections: LegalSection[] = [
  {
    "title": "Information you give us",
    "blocks": [
      {
        "ul": [
          "**Account details:** your name or username, email address or phone number, date of birth, and password (stored only in a scrambled form we cannot read).",
          "**Profile:** profile photo, bio, the area or home town you choose, and links you add.",
          "**What you post and send:** videos, photos, sounds, captions, comments, replies, quick posts, messages and voice notes, group messages, Show me requests, reports and appeals.",
          "**Things you send us:** support requests, film submissions, partnership or creator applications, and newsletter sign-ups."
        ]
      }
    ]
  },
  {
    "title": "Information collected when you use Wano",
    "blocks": [
      {
        "ul": [
          "**Device and app information:** device model, operating system, app version, language, IP address, and crash and speed reports (for example how long videos take to start).",
          "**Activity:** what you watch, like, follow, share and search for, when you open the app, and how you use features. We use this to run your feed and to keep Wano working well.",
          "**Approximate location:** your country and region, worked out from your IP address or the area you pick. We do not collect precise GPS location.",
          "**Push notification tokens**, so we can send the notifications you allow."
        ]
      }
    ]
  },
  {
    "title": "Find friends and your contacts",
    "blocks": [
      {
        "p": "Find friends is optional. It only runs when you tap \"Find my friends\" and your phone gives permission."
      },
      {
        "ul": [
          "On your phone, each contact's phone number is turned into a scrambled code (a one-way hash). Only these codes are sent to Wano. Names, email addresses, photos and other contact details never leave your phone.",
          "We compare the codes with the scrambled codes of Wano accounts that allow being found by phone number, and show you the matches. We do not store the codes you send.",
          "You can stop other people finding you this way at any time in Settings.",
          "If you invite someone, the invite is sent from your phone (for example through WhatsApp or SMS). We don't message your contacts."
        ]
      }
    ]
  },
  {
    "title": "Show me requests",
    "blocks": [
      {
        "p": "When you ask a creator or a place to \"Show me\" something, we store your request, the place you chose, and who asked or added \"Me too\". Creators see the request and how many people want it. Your name and city appear next to an answer only if you allow it and you are 16 or older; we never show anything closer than a city."
      }
    ]
  },
  {
    "title": "Groups",
    "blocks": [
      {
        "p": "Group messages, voice notes and shared posts are stored so members can read them. Members see your Wano name and photo, never your phone number or email. Group admins see join requests, including how long the person has been on Wano and how many posts they have. Messages that our safety checks flag, and messages that are reported, may be reviewed by Wano staff."
      }
    ]
  },
  {
    "title": "Connecting your TikTok account",
    "blocks": [
      {
        "p": "Connecting TikTok is optional. It only happens when you choose to in the Wano app and sign in to TikTok yourself, on TikTok's own page. Wano never sees your TikTok password."
      },
      {
        "ul": [
          "**Verifying your account:** with your permission, TikTok tells us your TikTok username, an account ID, your display name and your follower, like and video counts. We show \"Verified on TikTok\" and your follower count on your Wano profile, and use your username to recognise your own TikTok watermark on videos you post on Wano. TikTok numbers are never added to your Wano numbers.",
          "**Bringing over your posts (when this is available):** if you ask, TikTok prepares a one-time copy of the videos and photos you posted on TikTok, with your profile details, and makes it available to Wano. We only take posts you made yourself: never videos you liked, saved or shared, and never your messages, comments, followers or watch history. Each post brought over is marked \"First posted on TikTok\" with its original date. We delete TikTok's copy from our servers once your posts are brought over, and within 4 days at most.",
          "We do not use your TikTok information for advertising, and we never sell it or share it with anyone else.",
          "You can disconnect TikTok at any time in the app. We then delete your TikTok username, ID and counts from Wano. Posts you already brought over stay on Wano until you delete them.",
          "TikTok's own use of your information is covered by TikTok's privacy policy."
        ]
      }
    ]
  },
  {
    "title": "How we use information",
    "blocks": [
      {
        "ul": [
          "To create and run your account, and to show and recommend content.",
          "To make posting, messaging, groups, Show me, Find friends, challenges, points and other features work.",
          "To keep Wano safe: to check posts, pictures and messages for nudity, scams, spam and other breaches of our rules (partly with automated tools that run on our own servers), to handle reports and appeals, and to protect against fraud and misuse.",
          "To protect children and teens: some features are switched off for teen accounts (see section 10).",
          "To fix problems and improve speed and quality.",
          "To contact you about your account (for example sign-in codes, safety notices and decisions about your account).",
          "To send you occasional emails or notifications about what's new on Wano. Every update email has an unsubscribe link, and you can turn notifications off in Settings. Sign-in codes and account notices are still sent after you unsubscribe from updates."
        ]
      }
    ]
  },
  {
    "title": "Who we share information with",
    "blocks": [
      {
        "ul": [
          "**Other people on Wano:** whatever you post publicly, your profile, and things you share in groups or with Show me, as described above. Public posts can also appear on our website and in links you share.",
          "**Service providers** that help us run Wano, such as hosting and storage, video delivery, email delivery, push notifications and content recommendations. They may only use the information to provide their service to us.",
          "**Law enforcement or regulators,** when the law requires it, or to protect someone from serious harm. We preserve evidence when we suspect child exploitation and report it where the law requires."
        ]
      },
      {
        "p": "We never share your private messages publicly."
      }
    ]
  },
  {
    "title": "How long we keep information",
    "blocks": [
      {
        "ul": [
          "Your account and posts are kept until you delete them or your account.",
          "Private messages you delete are removed from view; we keep a private copy for up to 30 days so reports can be handled, then delete it.",
          "Information about suspended accounts may be kept longer when we need it as evidence of serious harm.",
          "Contact codes from Find friends are not stored."
        ]
      }
    ]
  },
  {
    "title": "Your choices and rights",
    "blocks": [
      {
        "p": "You can:"
      },
      {
        "ul": [
          "edit your profile, delete posts, and delete your account and its data from your Profile in the app;",
          "choose whether people can find you by phone number, who can add you to groups, and whether you take Show me requests;",
          "unsubscribe from update emails and turn off notifications;",
          "block and report people."
        ]
      },
      {
        "p": "Depending on where you live (for example under Uganda's Data Protection and Privacy Act, Kenya's Data Protection Act, Nigeria's Data Protection Act, the UK GDPR or the EU GDPR), you may also have the right to access, correct, delete or move your data, to object to or limit some uses, and to withdraw consent. Email [privacy@wanoafrica.com](mailto:privacy@wanoafrica.com) and we will respond within the time the law requires. You can also complain to your local data protection authority."
      }
    ]
  },
  {
    "title": "Children and teens",
    "blocks": [
      {
        "p": "Wano is not for children under 13, and we delete accounts we learn belong to someone under 13. For teen accounts (13 to 17), messages, groups and filming Show me requests are switched off, adults cannot add teens to groups, and we never show the name, face or posts of anyone under 16 on public web pages. Some features need a known date of birth."
      }
    ]
  },
  {
    "title": "Security",
    "blocks": [
      {
        "p": "We use encryption in transit and other technical and organizational safeguards. No system is completely secure, so please keep your sign-in details private. Wano will never ask for your password or a sign-in code."
      }
    ]
  },
  {
    "title": "International transfers",
    "blocks": [
      {
        "p": "Wano is used around the world, so your information may be processed in countries other than yours, where we or our service providers operate. We protect it as this policy describes wherever it is processed."
      }
    ]
  },
  {
    "title": "Changes to this policy",
    "blocks": [
      {
        "p": "We will update the date at the top when this policy changes, and tell you in the app or by email about important changes."
      }
    ]
  },
  {
    "title": "Contact us",
    "blocks": [
      {
        "p": "Questions about privacy or your data: [privacy@wanoafrica.com](mailto:privacy@wanoafrica.com)"
      }
    ]
  }
]

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="Last updated: December 28, 2026" intro={intro} sections={sections} />
}
