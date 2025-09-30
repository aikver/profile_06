// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center bg-white">
      <section className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* LEFT: Text block */}
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#3b4ba6] leading-tight">
              อยากมีเว็บไซต์
            </h1>

            <div className="mt-4 inline-block bg-black rounded-xl px-5 py-3">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                ถามอาจารย์ปุงปิง
              </span>
            </div>

            <p className="mt-6 text-2xl font-bold text-gray-900">เรียนรู้ทุกเรื่อง</p>
            <p className="text-lg sm:text-xl text-gray-700">ของการทำเว็บไซต์ในที่เดียว!</p>
            <div className="mt-10 flex flex-wrap gap-4">
             
            </div>
          </div>

          {/* RIGHT: Illustration */}
          <div className="flex justify-center">
            <Image
              src="/img/com.jpeg"   // ← ต้องเป็น .jpeg
              alt="Illustration: Computer Website"
              width={800}
              height={600}
              className="w-full max-w-lg h-auto rounded-2xl shadow-xl"
              priority
            />

          </div>
        </div>
      </section>
    </main>
  );
}
