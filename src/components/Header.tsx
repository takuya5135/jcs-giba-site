"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { getMailtoLink } from '@/lib/contact';

type Props = {
  dict: any;
  locale: string;
};

export default function Header({ dict, locale }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLanguageChange = (newLocale: string) => {
    if (newLocale === locale) return;
    
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');
    router.push(newPath);
  };

  const navLinks = [
    { href: "#business", label: dict.nav.business },
    { href: "#mission", label: dict.nav.mission },
    { href: "#principles", label: dict.nav.principle },
    { href: "#profile", label: dict.nav.profile },
    { href: "#services", label: dict.nav.services },
    { href: "#why-us", label: dict.nav.whyUs },
    { href: "#flow", label: dict.nav.flow },
    { href: "#tsushin", label: dict.nav.tsushin },
    ...(locale === 'ja' ? [{ href: "/ja/notice", label: "お知らせ" }] : []),
  ];

  const mailtoUrl = getMailtoLink(locale);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* ロゴ */}
        <Link href={`/${locale}`} className="flex shrink-0 items-center">
          <img 
            src="/images/logo.png" 
            alt={locale === 'ja' ? '合同会社JCSギバ' : locale === 'zh' ? 'JCS格巴合同会社' : 'JCS Giba LLC'} 
            className="h-12 lg:h-16 w-auto object-contain"
          />
        </Link>

        {/* PC用ナビゲーション */}
        <nav className="hidden xl:flex items-center space-x-7">
          {navLinks.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-[#0B2046] hover:text-[#F09A26] transition-colors duration-300 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-[#0B2046] hover:text-[#F09A26] transition-colors duration-300 whitespace-nowrap"
              >
                {link.label}
              </a>
            )
          )}

          {/* 言語切り替え */}
          <div className="flex items-center space-x-2 text-xs font-bold border-l border-slate-200 pl-6">
            <button
              onClick={() => handleLanguageChange('ja')}
              className={`px-2 py-1 rounded transition-colors ${locale === 'ja' ? 'text-[#F09A26] bg-[#0B2046]/5' : 'text-gray-400 hover:text-[#0B2046]'}`}
            >
              JA
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => handleLanguageChange('en')}
              className={`px-2 py-1 rounded transition-colors ${locale === 'en' ? 'text-[#F09A26] bg-[#0B2046]/5' : 'text-gray-400 hover:text-[#0B2046]'}`}
            >
              EN
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => handleLanguageChange('zh')}
              className={`px-2 py-1 rounded transition-colors ${locale === 'zh' ? 'text-[#F09A26] bg-[#0B2046]/5' : 'text-gray-400 hover:text-[#0B2046]'}`}
            >
              ZH
            </button>
          </div>

          {/* コンタクトボタン */}
          <a
            href={mailtoUrl}
            className="bg-[#0B2046] text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-[#F09A26] hover:shadow-md transition-all duration-300"
          >
            CONTACT
          </a>
        </nav>

        {/* スマホ用トグルボタン */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden p-2 text-[#0B2046] focus:outline-none"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* スマホ用メニュー */}
      {isOpen && (
        <div className="xl:hidden bg-white border-b border-slate-100 py-6 px-6 shadow-inner">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) =>
              link.href.startsWith('/') ? (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-semibold text-[#0B2046] hover:text-[#F09A26] transition-colors py-2 border-b border-slate-50"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-semibold text-[#0B2046] hover:text-[#F09A26] transition-colors py-2 border-b border-slate-50"
                >
                  {link.label}
                </a>
              )
            )}

            {/* 言語切り替え */}
            <div className="flex items-center space-x-2 py-2 border-b border-slate-50 flex-wrap gap-y-2">
              <span className="text-xs font-bold text-gray-400 mr-2">LANGUAGE:</span>
              <button
                onClick={() => { handleLanguageChange('ja'); setIsOpen(false); }}
                className={`text-sm font-bold px-3 py-1 rounded ${locale === 'ja' ? 'text-[#F09A26] bg-[#0B2046]/5' : 'text-gray-500'}`}
              >
                日本語 (JA)
              </button>
              <button
                onClick={() => { handleLanguageChange('en'); setIsOpen(false); }}
                className={`text-sm font-bold px-3 py-1 rounded ${locale === 'en' ? 'text-[#F09A26] bg-[#0B2046]/5' : 'text-gray-500'}`}
              >
                English (EN)
              </button>
              <button
                onClick={() => { handleLanguageChange('zh'); setIsOpen(false); }}
                className={`text-sm font-bold px-3 py-1 rounded ${locale === 'zh' ? 'text-[#F09A26] bg-[#0B2046]/5' : 'text-gray-500'}`}
              >
                中文 (ZH)
              </button>
            </div>

            {/* コンタクトボタン */}
            <a
              href={mailtoUrl}
              onClick={() => setIsOpen(false)}
              className="bg-[#0B2046] text-white text-center py-3 rounded-full text-sm font-bold hover:bg-[#F09A26] transition-all duration-300 mt-2 block"
            >
              CONTACT
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
