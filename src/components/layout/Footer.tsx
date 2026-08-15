/**
 * Composant Footer (Pied de page).
 * Affiche les informations de contact, les liens rapides, les mentions légales 
 * et le disclaimer médical nécessaire pour un site lié à la santé.
 */
export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-12 pb-8 md:pt-16 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12">
          
          {/* Logo & Description */}
          <div className="md:col-span-4 flex flex-col gap-6 items-start">
            <div
              className="font-serif font-bold tracking-tight cursor-pointer"
              style={{ fontSize: '36px', display: 'flex', alignItems: 'baseline', lineHeight: 1 }}
              onClick={() => window.scrollTo({top:0, behavior:'smooth'})}
            >
              <span style={{ color: 'var(--color-foreground)' }}>G</span>
              <span style={{ position: 'relative', display: 'inline-block', color: 'var(--color-foreground)' }}>
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  style={{ position:'absolute', width:'10px', height:'14px', left:'50%', top:'-0.1em', transform:'translateX(-50%)', display:'block' }}>
                  <path d="M12 2c0 0-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z" fill="#C0392B"/>
                </svg>
                ı
              </span>
              <span style={{ color: 'var(--color-foreground)' }}>ve</span>
              <span style={{ color: 'var(--color-primary)' }}>L</span>
              <span style={{ position: 'relative', display: 'inline-block', color: 'var(--color-primary)' }}>
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  style={{ position:'absolute', width:'10px', height:'14px', left:'50%', top:'-0.1em', transform:'translateX(-50%)', display:'block' }}>
                  <path d="M12 2c0 0-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z" fill="#C0392B"/>
                </svg>
                ı
              </span>
              <span style={{ color: 'var(--color-primary)' }}>fe</span>
            </div>
            
            <p className="text-foreground/80 text-lg leading-relaxed pr-4">
              Une initiative indépendante et informative pour encourager et faciliter le don de sang au Bénin.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4 lg:col-span-3 lg:col-start-6 flex flex-col gap-5">
            <h4 className="font-bold text-lg uppercase tracking-wider text-primary">Navigation</h4>
            <ul className="flex flex-col gap-3">
              <li><button onClick={() => document.getElementById('comprendre')?.scrollIntoView({behavior: 'smooth'})} className="text-foreground/80 hover:text-accent font-medium text-lg transition-colors">Comprendre le don</button></li>
              <li><button onClick={() => document.getElementById('eligibilite')?.scrollIntoView({behavior: 'smooth'})} className="text-foreground/80 hover:text-accent font-medium text-lg transition-colors">Éligibilité</button></li>
              <li><button onClick={() => document.getElementById('centres')?.scrollIntoView({behavior: 'smooth'})} className="text-foreground/80 hover:text-accent font-medium text-lg transition-colors">Trouver un centre</button></li>
              <li><button onClick={() => document.getElementById('faq')?.scrollIntoView({behavior: 'smooth'})} className="text-foreground/80 hover:text-accent font-medium text-lg transition-colors">FAQ</button></li>
            </ul>
          </div>

          {/* Informations */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-5">
            <h4 className="font-bold text-lg uppercase tracking-wider text-primary">Informations</h4>
            <div className="flex flex-col gap-3 text-foreground/80 text-lg font-medium">
              <p>Projet non affilié à l'Agence Nationale de Transfusion Sanguine du Bénin.</p>
              <p>Les données sont fournies à titre indicatif et éducatif.</p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-foreground/60 text-base font-medium">
          <p>© {new Date().getFullYear()} GiveLife. Projet éducatif.</p>
          <div className="flex flex-wrap gap-6 justify-center">
            <a href="#" className="hover:text-primary transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
