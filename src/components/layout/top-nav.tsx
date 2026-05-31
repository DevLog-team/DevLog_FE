'use client';

import { useRef, useState, useEffect } from 'react';
import { Search, Bell, HelpCircle, ChevronDown, User, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { logout } from '@/lib/auth/api';
import { Button } from '@/components/ui/button';

export function TopNav() {
    const user = useAuthStore((s) => s.user);
    const clearUser = useAuthStore((s) => s.clearUser);
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!menuOpen) return;
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [menuOpen]);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        await logout();
        document.cookie = 'access_token=; max-age=0; path=/';
        clearUser();
        router.push('/login');
    };

    return (
        <>
        <header className="flex h-14 shrink-0 items-center justify-end gap-2 border-b border-slate-200 bg-white px-6">
            <button className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700">
                <Search className="h-4 w-4" />
            </button>

            <button className="relative flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700">
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                    3
                </span>
            </button>

            <button className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700">
                <HelpCircle className="h-4 w-4" />
            </button>

            <div className="ml-1 h-5 w-px bg-slate-200" />

            <div ref={menuRef} className="relative">
                <button
                    onClick={() => setMenuOpen((v) => !v)}
                    className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                    <div className="h-7 w-7 overflow-hidden rounded-full bg-slate-200">
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=devlog"
                            alt="avatar"
                            className="h-full w-full object-cover"
                            onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                            }}
                        />
                    </div>
                    <span>{user?.name ?? '김개발'}</span>
                    <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
                </button>

                {menuOpen && (
                    <div className="absolute right-0 top-11 z-50 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                        <div className="border-b border-slate-100 px-4 py-2.5">
                            <p className="text-xs font-semibold text-slate-900">{user?.name ?? '김개발'}</p>
                            <p className="truncate text-[11px] text-slate-400">{user?.email ?? ''}</p>
                        </div>
                        <button
                            onClick={() => { setMenuOpen(false); }}
                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
                        >
                            <User className="h-3.5 w-3.5 text-slate-400" />
                            내 정보
                        </button>
                        <button
                            onClick={() => { setMenuOpen(false); setShowLogoutConfirm(true); }}
                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-500 transition hover:bg-red-50"
                        >
                            <LogOut className="h-3.5 w-3.5" />
                            로그아웃
                        </button>
                    </div>
                )}
            </div>
        </header>

        {showLogoutConfirm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/30" onClick={() => !isLoggingOut && setShowLogoutConfirm(false)} />
                <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-50">
                        <LogOut className="h-5 w-5 text-red-500" />
                    </div>
                    <h2 className="mb-1 text-base font-bold text-slate-900">로그아웃</h2>
                    <p className="text-sm text-slate-500">정말 로그아웃 하시겠습니까?</p>
                    <div className="mt-6 flex justify-end gap-3">
                        <Button variant="outline" type="button" onClick={() => setShowLogoutConfirm(false)} disabled={isLoggingOut}>
                            취소
                        </Button>
                        <Button variant="danger" type="button" onClick={handleLogout} disabled={isLoggingOut}>
                            {isLoggingOut ? '로그아웃 중...' : '로그아웃'}
                        </Button>
                    </div>
                </div>
            </div>
        )}
        </>
    );
}
