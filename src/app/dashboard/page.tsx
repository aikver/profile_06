'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface AdminStats {
  userCount: number;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    if (session?.user?.role === 'ADMIN') {
      const fetchStats = async () => {
        try {
          const res = await fetch('/api/admin/stats');
          if (res.ok) {
            const data = await res.json();
            setStats(data);
          }
        } catch (error) {
          console.error("Failed to fetch admin stats:", error);
        }
      };
      fetchStats();
    }
  }, [session]);

  if (status === 'loading') {
    return <p className="text-center mt-10">กำลังโหลด...</p>;
  }

  if (status === 'unauthenticated') {
    return <p className="text-center mt-10">กรุณาเข้าสู่ระบบ</p>;
  }

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">แดชบอร์ด</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-700">ยินดีต้อนรับ, {session?.user?.name || session?.user?.email}</h2>
        <p className="text-gray-500 mt-2">นี่คือหน้าแดชบอร์ดของคุณ</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* User Info Card */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-lg text-gray-700">ข้อมูลผู้ใช้</h3>
          <p className="mt-4"><strong>ชื่อ:</strong> {session?.user?.name || 'N/A'}</p>
          <p><strong>อีเมล:</strong> {session?.user?.email}</p>
          <p><strong>บทบาท:</strong> <span className={`px-2 py-1 text-sm font-semibold rounded-full ${session?.user?.role === 'ADMIN' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{session?.user?.role}</span></p>
        </div>

        {/* Admin-specific cards */}
        {session?.user?.role === 'ADMIN' && (
          <>
            {/* User Count Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg text-gray-700">สถิติระบบ</h3>
              <p className="text-4xl font-bold mt-4">{stats ? stats.userCount : '...'}</p>
              <p className="text-gray-500">ผู้ใช้ทั้งหมดในระบบ</p>
            </div>

            {/* User Management Card */}
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-between">
              <h3 className="font-semibold text-lg text-gray-700">การจัดการ</h3>
              <p className="text-gray-500 mt-2">จัดการผู้ใช้และบทบาท</p>
              <Link href="/admin/users" className="mt-4 text-center bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700">
                ไปที่หน้าจัดการผู้ใช้
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}