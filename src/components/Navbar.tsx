'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold hover:text-blue-200">
          AIKVER APP
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/" className="hover:text-blue-200">หน้าแรก</Link>
          {session ? (
            <>
              <Link href="/dashboard" className="hover:text-blue-200">แดชบอร์ด</Link>
              {session.user?.role === 'ADMIN' && (
                <Link href="/admin" className="hover:text-blue-200">ผู้ดูแลระบบ</Link>
              )}
              <Link href="/profile" className="hover:text-blue-200">โปรไฟล์</Link>
              <button onClick={() => signOut({ callbackUrl: "/login" })} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md">
                ออกจากระบบ
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-blue-200">เข้าสู่ระบบ</Link>
              <Link href="/register" className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md">ลงทะเบียน</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
