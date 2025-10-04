"use client";

import { useUserStore } from '@/stores/user-store';
import { getGreeting } from '@/utils/getGreeting';
import React from 'react'

const AppHeader = () => {
    const { user } = useUserStore();
    const { icon, text } = getGreeting(user?.name ?? "Tahsan Khan");
    return (
        <header className="sticky top-0 z-50">
            <div className='bg-white px-4 py-3.5 rounded-xl mb-4'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        {icon}
                        <h2 className='largeMedium text-[var(--text-primary)]'>Hello, {text}</h2>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default AppHeader
