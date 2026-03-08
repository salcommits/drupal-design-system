import {
  Roboto,
  Open_Sans,
  Noto_Sans,
  Poppins,
  Inter,
  Playfair_Display,
  Merriweather,
  Lora,
  IBM_Plex_Sans,
  PT_Serif,
  Josefin_Sans,
  Libre_Baskerville,
  Bitter,
  Bebas_Neue,
} from 'next/font/google'

export const inter = Inter({ subsets: ['latin'], display: 'swap' })
export const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  style: ['normal', 'italic'],
})
export const open_sans = Open_Sans({ subsets: ['latin'], display: 'swap' })
export const noto_sans = Noto_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
})
export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
})
export const playfair_display = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
})
export const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
})
export const lora = Lora({ subsets: ['latin'], display: 'swap' })
export const ibm_plex_sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
})
export const pt_serif = PT_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
})
export const josefin_sans = Josefin_Sans({
  subsets: ['latin'],
  display: 'swap',
})
export const libre_baskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
})
export const bitter = Bitter({ subsets: ['latin'], display: 'swap' })
export const bebas_neue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
})
