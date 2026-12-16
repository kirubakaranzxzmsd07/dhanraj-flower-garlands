import { LangProvider } from '@/components/Lang'
import SmoothScroll from '@/components/SmoothScroll'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Collection from '@/components/Collection'
import Marquee from '@/components/Marquee'
import Work from '@/components/Work'
import Occasions from '@/components/Occasions'
import Process from '@/components/Process'
import Order from '@/components/Order'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <LangProvider>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <Collection />
        <Marquee />
        <Work />
        <Occasions />
        <Process />
        <Order />
      </main>
      <Footer />
    </LangProvider>
  )
}
