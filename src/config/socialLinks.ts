import type { IconType } from 'react-icons'
import {
  SiFacebook,
  SiGmail,
  SiInstagram,
  SiWhatsapp,
  SiX,
} from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa'

export type SocialLink = {
  label: string
  value: string
  href: string
  Icon: IconType
  external: boolean
}

export const socialLinks: SocialLink[] = [
  {
    label: 'Gmail',
    value: 'archived.digital@gmail.com',
    href: 'mailto:archived.digital@gmail.com',
    Icon: SiGmail,
    external: false,
  },
  {
    label: 'WhatsApp',
    value: '+880 1619-375433',
    href: 'https://wa.me/8801619375433',
    Icon: SiWhatsapp,
    external: true,
  },
  {
    label: 'Facebook',
    value: 'Archived Digital Solutions',
    href: 'https://www.facebook.com/profile.php?id=61597328348942',
    Icon: SiFacebook,
    external: true,
  },
  {
    label: 'Instagram',
    value: '@archived.digital.solutions',
    href: 'https://www.instagram.com/archived.digital.solutions/',
    Icon: SiInstagram,
    external: true,
  },
  {
    label: 'X',
    value: '@archiveddigital',
    href: 'https://x.com/archiveddigital',
    Icon: SiX,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'Akib Al Imran · Founder',
    href: 'https://www.linkedin.com/in/akib-al-imran-3595b4456/',
    Icon: FaLinkedinIn,
    external: true,
  },
]
