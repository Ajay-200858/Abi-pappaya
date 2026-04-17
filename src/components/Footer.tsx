export default function Footer() {
  return (
    <footer className="reel-section !h-auto py-20 px-6 bg-brand-dark border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Branding */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-green flex items-center justify-center">
                <span className="text-white font-black">A</span>
             </div>
             <div className="text-left font-display font-black text-2xl tracking-tighter text-white uppercase">
              ABI PAPPAYA
             </div>
          </div>
          <p className="text-slate-500 text-sm max-w-xs text-center md:text-left font-medium">
            Coimbatore&apos;s Freshest Papaya Spot. Farm-to-delivery experience reinvented for health and taste.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-10">
            {['Home', 'Menu', 'Quality', 'Location', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-brand-orange transition-all">
                {link}
              </a>
            ))}
        </div>

        {/* Contact info shortcut */}
        <div className="text-center md:text-right">
           <p className="text-white font-bold text-sm mb-1">+91 9952833686</p>
           <p className="text-slate-600 text-xs font-medium">Peelamedu, Coimbatore</p>
           <p className="text-[10px] text-brand-green font-bold mt-4 uppercase tracking-[0.2em]">Open Daily 6AM - 8PM</p>
        </div>
      </div>

      {/* Grounding */}
      <div className="mt-20 pt-8 border-t border-white/5 text-center">
          <p className="text-[9px] text-slate-700 font-bold uppercase tracking-[0.5em]">
            © {new Date().getFullYear()} ABI PAPPAYA · Engineered for Excellence
          </p>
      </div>
    </footer>
  );
}
