"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function AboutPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-green-100 flex flex-col justify-between">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-amber-100 bg-white/90 backdrop-blur">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <Link href="/" className="flex items-center gap-1">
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
            className={`${isOpen ? "block" : "hidden"
              } w-full sm:block sm:w-auto`}
          >
            <div className="menu mt-4 flex flex-col gap-4 border-t border-amber-100 pt-4 text-2xl font-medium text-emerald-800 sm:mt-0 sm:flex-row sm:gap-6 sm:border-0 sm:pt-0">
              <Link
                href="/#menu"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#6CBD75]"
              >
                เมนู
              </Link>
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#6CBD75]"
              >
                ติดต่อ
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl px-4 py-16">
        {/* ส่วนหัวเรื่องราว */}
        <div className="text-center">
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl">
            เกี่ยวกับร้าน <span className="text-emerald-700">Kanwy</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-900/80">
            จุดเริ่มต้นเล็ก ๆ จากความหลงใหลในกลิ่นหอมของกาแฟคั่วสด
            สู่พื้นที่พักผ่อนสบาย ๆ ที่อยากให้ทุกเช้าของคุณเริ่มต้นได้อย่างสดชื่น
          </p>
        </div>

        {/* กล่องเล่าเรื่องราวของร้าน */}
        <div className="mt-12 rounded-2xl border border-lime-100 bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-2xl font-bold text-emerald-950">
            ทำไมต้องเป็น Kanwy?
          </h2>
          <p className="mt-4 leading-relaxed text-stone-600">
            ที่ <strong className="text-emerald-900">Kanwy</strong> เราเชื่อว่ากาแฟที่ดีไม่ได้มีแค่รสชาติที่กลมกล่อม
            แต่คือช่วงเวลาดี ๆ ที่คุณได้หยุดพักจากความเร่งรีบ เราจึงใส่ใจตั้งแต่การคัดเลือกเมล็ดกาแฟคุณภาพจากแหล่งปลูก
            ควบคุมระดับการคั่วให้ดึงเอกลักษณ์ของเมล็ดออกมาได้เต็มที่ และชงสดใหม่ทุกแก้วด้วยความตั้งใจ
          </p>
        </div>

        {/* การ์ดจุดเด่น 3 ข้อ */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-lime-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl">
              🌱
            </div>
            <h3 className="mt-4 text-lg font-bold text-emerald-950">
              เมล็ดกาแฟคัดพิเศษ
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              คัดสรรเมล็ดกาแฟอาราบิก้าคุณภาพดี คั่วสดใหม่เพื่อให้ได้กลิ่นหอมและรสชาติที่เป็นเอกลักษณ์
            </p>
          </div>

          <div className="rounded-xl border border-lime-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl">
              ☕
            </div>
            <h3 className="mt-4 text-lg font-bold text-emerald-950">
              ชงสดใหม่แก้วต่อแก้ว
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              พิถีพิถันทุกขั้นตอนการสกัดช็อตกาแฟและตีฟองนม เพื่อให้ได้รสชาติที่ลงตัวในทุกเมนู
            </p>
          </div>

          <div className="rounded-xl border border-lime-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl">
              🌿
            </div>
            <h3 className="mt-4 text-lg font-bold text-emerald-950">
              บรรยากาศสบาย ๆ
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              พื้นที่สีเขียวสบายตา เหมาะทั้งแวะซื้อกาแฟยามเช้า นั่งทำงาน หรือพักผ่อนในวันสบาย ๆ
            </p>
          </div>
        </div>

        {/* ข้อมูลเวลาเปิด-ปิด & ที่ตั้ง */}
        <div className="mt-8 rounded-2xl border border-emerald-800/15 bg-white/80 p-8 shadow-sm">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold text-emerald-950">
                เวลาเปิดให้บริการ
              </h3>
              <ul className="mt-3 space-y-1 text-stone-600">
                <li>จันทร์ – ศุกร์ : 07:00 – 17:00 น.</li>
                <li>เสาร์ – อาทิตย์ : 08:00 – 18:00 น.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-emerald-950">
                ที่ตั้งร้าน
              </h3>
              <p className="mt-3 text-stone-600">
                1747/6 ถนนสุขุมวิท แขวงบางจาก เขตบางนา เชียงใหม่ 10260
              </p>
            </div>
          </div>
        </div>

        {/* ปุ่มนำทาง */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-full border border-emerald-800/30 bg-white px-6 py-3 text-base font-medium text-emerald-950 hover:bg-emerald-50"
          >
            ← กลับหน้าแรก
          </Link>
          <Link
            href="/#menu"
            className="rounded-full bg-emerald-800 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-[#83E68E]"
          >
            ดูเมนูแนะนำของร้าน
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 border-t border-stone-800 text-stone-300">
        <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <span
              id="contact"
              className="text-sm text-stone-400 text-center sm:text-left"
            >
              © 2026{" "}
              <a className="font-medium text-white hover:underline transition">
                กานต์รวี ห้วนยิ้มเส้ง
              </a>{" "}
              <span className="text-stone-600 mx-1">•</span>{" "}
              <a className="hover:text-white hover:underline transition">
                Flowbite™
              </a>
              . All Rights Reserved.
            </span>

            <div className="mt-4 flex items-center justify-center space-x-3 sm:mt-0">
              <a
                href="#"
                aria-label="Facebook page"
                className="p-2 rounded-full bg-stone-800/80 text-white hover:bg-blue-600 hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg
                  className="w-5 h-5"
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

              <a
                href="#"
                aria-label="Discord community"
                className="p-2 rounded-full bg-stone-800/80 text-white hover:bg-indigo-500 hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg
                  className="w-5 h-5"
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