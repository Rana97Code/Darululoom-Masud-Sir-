import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import { useSelector } from 'react-redux';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import Home from './pages/Home';
import About from './pages/About';
import Admission from './pages/Admission';
import Notice from './pages/Notice';
import Staff from './pages/Staff';
import Students from './pages/Students';
import Blog from './pages/Blog';
import Gallery from './pages/Gallery';
import BlogDetails from './pages/BlogDetails';
import NoticeDetail from './pages/NoticeDetail';
import Contact from './pages/Contact';
import ErrorBoundary from './components/common/ErrorBoundary';
import ErrorPage from './pages/ErrorPage';
import { PageRevealProvider } from './app/PageRevealContext';

const PAGE_EASE = [0.22, 1, 0.36, 1];

export default function App() {
  const lang = useSelector((s) => s.ui.lang);
  const location = useLocation();
  const { pathname } = location;
  const reduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);
  }, [lang]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.55, ease: PAGE_EASE }}
    >
      <Header />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              reduced
                ? { duration: 0.15 }
                : { duration: 0.55, ease: PAGE_EASE }
            }
          >
            <PageRevealProvider>
              <ErrorBoundary key={pathname}>
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/admission" element={<Admission />} />
                  <Route path="/notice" element={<Notice />} />
                  <Route path="/man-power" element={<Staff />} />
                  <Route path="/student-profile" element={<Students />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:id" element={<BlogDetails />} />
                  <Route path="/notice-detail/:id" element={<NoticeDetail />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<ErrorPage code={404} />} />
                </Routes>
              </ErrorBoundary>
            </PageRevealProvider>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  );
}
