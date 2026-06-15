import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BackgroundVideo from './components/BackgroundVideo'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PlaceholderPage from './components/PlaceholderPage'
import { ContactModalProvider } from './components/ContactModalProvider'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ContactModalProvider>
        <ScrollToTop />
        <div className="relative min-h-screen">
          <BackgroundVideo />
          <Navbar />
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route
              path="/labs"
              element={
                <PlaceholderPage
                  title="Labs"
                  tagline="Experiments, prototypes, and what-ifs."
                  description="A rotating collection of internal R&D. What sticks becomes Studio work; what doesn't gets archived here for posterity. New things drop monthly — give it a look."
                />
              }
            />
            <Route
              path="/studio"
              element={
                <PlaceholderPage
                  title="Studio"
                  tagline="How we think, build, and ship."
                  description="A look under the hood: our process, our principles, the people behind the pixels. Case studies and process notes will live here. (In progress.)"
                />
              }
            />
            <Route
              path="/openings"
              element={
                <PlaceholderPage
                  title="Openings"
                  tagline="Come work with us."
                  description="We're a small, opinionated team. We hire slowly and on signal. Open roles will be posted here as they come up. In the meantime, send us a brief hello — we keep a file."
                />
              }
            />
            <Route
              path="/shop"
              element={
                <PlaceholderPage
                  title="Shop"
                  tagline="Objects, prints, and small things."
                  description="A small selection of things we've made that we like enough to share. Drops are infrequent and intentional. (Launching soon.)"
                />
              }
            />
            <Route
              path="*"
              element={
                <PlaceholderPage
                  title="404"
                  tagline="That page doesn't exist (yet)."
                  description="Try the menu above, or head back home. If you got here from a link, drop us a note and we'll fix it."
                />
              }
            />
          </Routes>
        </div>
      </ContactModalProvider>
    </BrowserRouter>
  )
}
