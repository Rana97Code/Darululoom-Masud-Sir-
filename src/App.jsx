import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import { useSelector } from 'react-redux';
import { MotionConfig } from 'motion/react';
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

export default function App() {
  const lang = useSelector((s) => s.ui.lang);
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);
  }, [lang]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <Header />
      <main>
        <ErrorBoundary key={pathname}>
          <Routes>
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
            <Route path="*" element={<Home />} />
            <Route path="*" element={<ErrorPage code={404} />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppButton />
      </MotionConfig>
    </>
  );
}
