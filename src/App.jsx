import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Spinner from './components/Spinner';
import useUIStore from './store/uiStore';

// Lazy load all page components
const Home = lazy(() => import('./pages/Home'));
const PostsList = lazy(() => import('./pages/PostsList'));
const PostDetail = lazy(() => import('./pages/PostDetail'));
const PostEditor = lazy(() => import('./pages/PostEditor'));
const Research = lazy(() => import('./pages/Research'));
const People = lazy(() => import('./pages/People'));
const Publications = lazy(() => import('./pages/Publications'));
const Software = lazy(() => import('./pages/Software'));
const Resources = lazy(() => import('./pages/Resources'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const VerifyEmail = lazy(() => import('./pages/VerifyEmail'));
const Profile = lazy(() => import('./pages/Profile'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Tutorials = lazy(() => import('./pages/Tutorials'));

// Admin pages
const AdminLayout = lazy(() => import('./components/AdminLayout'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminPosts = lazy(() => import('./pages/admin/AdminPosts'));
const AdminComments = lazy(() => import('./pages/admin/AdminComments'));
const AdminContent = lazy(() => import('./pages/admin/AdminContent'));
const AdminTutorials = lazy(() => import('./pages/admin/AdminTutorials'));
const AdminSoftware = lazy(() => import('./pages/admin/AdminSoftware'));
const AdminPublications = lazy(() => import('./pages/admin/AdminPublications'));
const AdminPeople = lazy(() => import('./pages/admin/AdminPeople'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

function App() {
  const { theme } = useUIStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  return (
    <Router>
      <div className='min-h-screen flex flex-col dark:bg-gray-900'>
        <Navbar />
        <main className='grow'>
          <Suspense
            fallback={
              <div className='container mx-auto px-4 py-20'>
                <Spinner />
              </div>
            }>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/posts' element={<PostsList />} />
              <Route
                path='/posts/new'
                element={
                  <ProtectedRoute>
                    <PostEditor />
                  </ProtectedRoute>
                }
              />
              <Route
                path='/posts/edit/:slug'
                element={
                  <ProtectedRoute>
                    <PostEditor />
                  </ProtectedRoute>
                }
              />
              <Route path='/posts/:slug' element={<PostDetail />} />
              <Route path='/research' element={<Research />} />
              <Route path='/people' element={<People />} />
              <Route path='/publications' element={<Publications />} />
              <Route path='/software' element={<Software />} />
              <Route path='/resources' element={<Resources />} />
              <Route path='/about' element={<About />} />
              <Route path='/contact' element={<Contact />} />
              <Route path='/tutorials' element={<Tutorials />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/forgot-password' element={<ForgotPassword />} />
              <Route path='/reset-password/:token' element={<ResetPassword />} />
              <Route path='/verify-email/:token' element={<VerifyEmail />} />
              <Route
                path='/profile'
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path='/dashboard'
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path='/admin'
                element={
                  <ProtectedRoute requiredRole='admin'>
                    <AdminLayout />
                  </ProtectedRoute>
                }>
                <Route path='users' element={<AdminUsers />} />
                <Route path='posts' element={<AdminPosts />} />
                <Route path='comments' element={<AdminComments />} />
                <Route path='content' element={<AdminContent />} />
                <Route path='tutorials' element={<AdminTutorials />} />
                <Route path='software' element={<AdminSoftware />} />
                <Route path='publications' element={<AdminPublications />} />
                <Route path='people' element={<AdminPeople />} />
                <Route path='settings' element={<AdminSettings />} />
              </Route>
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <Toaster position='bottom-right' />
        <Analytics />
      </div>
    </Router>
  );
}

export default App;
