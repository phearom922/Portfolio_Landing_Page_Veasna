const Footer = () => {
    return (
      <footer className="bg-slate-900 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} <span className="text-amber-500 font-bold">Peach Veasna</span>. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm mt-2">
            Professional Portfolio
          </p>
        </div>
      </footer>
    );
  };
  
  export default Footer;
  
