import Link from 'next/link'
import { company } from '@/lib/constants'
import { contactInfo, footer as footerContent } from '@/lib/site-content'
import { BrandMark } from '@/components/brand'

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark />
              <div className="flex flex-col leading-none">
                <span className="font-heading text-[15px] font-extrabold text-white">
                  CloudRack Systems
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  IT Solutions &amp; Staffing
                </span>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-white/55">
              A premium IT solutions and technology staffing partner helping
              organizations modernize platforms, strengthen infrastructure, deploy
              AI-enabled systems, and secure specialized technology talent.
            </p>
            <div className="mt-7 grid max-w-sm grid-cols-1 gap-4 text-sm text-white/58 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/35">
                  {contactInfo.office.label}
                </h3>
                <address className="mt-2 not-italic leading-relaxed">
                  {contactInfo.office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/35">
                  {contactInfo.phone.label}
                </h3>
                <a
                  href={contactInfo.phone.href}
                  className="enterprise-transition mt-2 inline-flex font-semibold text-white/70 hover:text-white"
                >
                  {contactInfo.phone.display}
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerContent.columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                  {column.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="enterprise-transition text-sm font-medium text-white/70 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/45">
            © {company.year} {company.fullName} All rights reserved.
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/35">
            Cloud • AI • Infrastructure • Talent
          </p>
        </div>
      </div>
    </footer>
  )
}
