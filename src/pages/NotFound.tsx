import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { site } from '@/lib/site';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-6 text-center">
      <div className="absolute left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-devil-red/20 blur-[120px]" aria-hidden />
      <div className="relative">
        <span className="sticker mx-auto block h-24 w-24 -rotate-6 overflow-hidden rounded-3xl">
          <img src={site.logo} alt="" className="h-full w-full object-cover" />
        </span>
        <h1 className="mt-10 font-display text-8xl font-extrabold text-ember">404</h1>
        <p className="mt-3 text-xl text-cream/70">This world hasn&rsquo;t been dreamed up yet.</p>
        <a href={import.meta.env.BASE_URL} className="btn-primary mt-8 !px-7 !py-3.5">
          Back to home
        </a>
      </div>
    </main>
  );
};

export default NotFound;
