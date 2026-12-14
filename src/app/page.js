"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import QuantityPicker from "@/components/QuantityPicker";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <div className="min-h-screen bg-green-100">
      <nav className="sticky top-0 z-20 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between p-4">
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault(); setIsOpen(false); window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-1"
          >
            <Image
              src="/icon.png"
              alt="Kanwy Logo"
              width={60}
              height={60}
              className="h-15 w-15 object-contain"
            />
            <span className="text-5xl font-bold text-[#83E68E]">Kanwy</span>
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-emerald-950 hover:bg-emerald-50 sm:hidden"
            aria-expanded={isOpen}
          >
            <span className="sr-only">เปิดเมนูหลัก</span>
            <svg
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>

          <div
            className={`${isOpen ? "block" : "hidden"} w-full sm:block sm:w-auto`}
          >
            <div className="menu mt-4 flex flex-col gap-4 border-t border-amber-100 pt-4 text-center text-2xl font-medium text-emerald-800 sm:mt-0 sm:flex-row sm:gap-6 sm:border-0 sm:pt-0">
              <Link
                href="/#menu"
                onClick={(e) => scrollToSection(e, "menu")}
                className="hover:text-[#6CBD75]"
              >
                เมนู
              </Link>
              <Link
                href="/#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="hover:text-[#6CBD75]"
              >
                ติดต่อ
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero-fade mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-emerald-950 sm:text-6xl">
          เติมความสดชื่น
          <span className="text-[#83E68E]" data-text="ทุกเช้า">
            ทุกเช้า
          </span>
          <br className="hidden sm:inline" /> ด้วยกาแฟแก้วโปรดของคุณ
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-emerald-900/80">
          คัดสรรเมล็ดกาแฟคุณภาพ ชงสดใหม่ในบรรยากาศสบาย ๆ ที่ Kanwy
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/#menu"
            onClick={(e) => scrollToSection(e, "menu")}
            className="inline-flex items-center justify-center rounded-lg bg-emerald-800 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#83E68E] hover:shadow-xl"
          >
            ดูเมนูแนะนำ
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-emerald-800/30 bg-white/70 px-6 py-3 text-base font-medium text-emerald-950 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
          >
            เกี่ยวกับร้าน
          </Link>
        </div>
      </header>

      {/* Menu */}
      <main id="menu" className="mx-auto max-w-5xl scroll-mt-28 px-4 pb-16 text-emerald-950">
        <h2 className="mb-4 text-3xl font-bold">เมนูแนะนำ</h2>
        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              inStock={product.inStock}
              image={product.image}
              category={product.category}
              tag={product.tag}
            />
          ))}
        </div>
      </main>

      <footer id="contact" className="border-t border-stone-800 bg-stone-900 text-stone-300">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:py-10">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <Link href="/" className="inline-flex items-center gap-2">
                <Image
                  src="/icon.png"
                  alt="Kanwy Logo"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
                <span className="text-2xl font-bold text-[#83E68E]">Kanwy</span>
              </Link>
              <p className="mt-2 text-sm text-stone-400">
                คัดสรรเมล็ดกาแฟคุณภาพ ชงสดใหม่ทุกเช้าเพื่อวันดี ๆ ของคุณ
              </p>
            </div>

            <ul className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-stone-300">
              <li>
                <Link href="/"
            onClick={(e) => {
              e.preventDefault(); setIsOpen(false); window.scrollTo({ top: 0, behavior: "smooth" });
            }} className="transition hover:text-[#83E68E]">
                  หน้าแรก
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="transition hover:text-[#83E68E]">
                  เมนูแนะนำ
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#83E68E]">
                  เกี่ยวกับร้าน
                </Link>
              </li>
            </ul>
          </div>

          <hr className="my-6 border-stone-800" />

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <span className="text-center text-sm text-stone-400 sm:text-left">
              © 2026{" "}
              <span className="font-medium text-white">กานต์รวี ห้วนยิ้มเส้ง</span>
              . All Rights Reserved.
            </span>
            <div className="flex items-center space-x-3">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/login/?locale=th_TH"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook page"
                className="rounded-full bg-stone-800/80 p-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600"
              >
                <svg
                  className="h-5 w-5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram page"
                className="rounded-full bg-stone-800/80 p-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-pink-600"
              >
                <svg
                  className="h-5 w-5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    fillRule="evenodd"
                    d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>

              {/* Discord */}
              <a
                href="https://discord.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord community"
                className="rounded-full bg-stone-800/80 p-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-500"
              >
                <svg
                  className="h-5 w-5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.942 5.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.529 1.1 15.175 15.175 0 0 0-4.573 0 11.586 11.586 0 0 0-.535-1.1 16.274 16.274 0 0 0-4.129 1.3 17.392 17.392 0 0 0-2.868 11.662 15.785 15.785 0 0 0 4.963 2.521c.41-.564.773-1.16 1.084-1.785a10.638 10.638 0 0 1-1.706-.83c.143-.106.283-.217.418-.331a11.664 11.664 0 0 0 10.118 0c.137.114.277.225.418.331-.544.328-1.116.606-1.71.832a12.58 12.58 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595 17.286 17.286 0 0 0-2.973-11.59ZM8.678 14.813a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.929 1.929 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}