interface FooterProps {
  dark: boolean
}

export function Footer({ dark }: FooterProps) {
  return (
    <footer
      className={`py-10 px-6 border-t ${dark ? 'bg-[#0A0A0A] border-white/6' : 'bg-[#EDEAE0] border-black/6'}`}
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className={`font-display font-700 text-sm ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}>
            SB<span className="text-[#5C7A3E]">.</span>
          </span>
          <span className={`text-xs ${dark ? 'text-[#F5F0E8]/30' : 'text-[#1A1A1A]/30'}`}>
            © {new Date().getFullYear()} Sean Bryan. All rights reserved.
          </span>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex items-center gap-6" role="list">
            {['home', 'about', 'projects', 'contact'].map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`text-xs capitalize transition-colors duration-300 hover:text-[#5C7A3E] ${dark ? 'text-[#F5F0E8]/35' : 'text-[#1A1A1A]/35'}`}
                >
                  {id}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
