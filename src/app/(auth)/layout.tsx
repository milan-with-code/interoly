import React from "react";
import Image from "next/image";
import { Lock } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-[#F4F6F6]">
            <section className="flex-1 flex items-center justify-center min-h-screen p-4">
                <article className="bg-white rounded-lg p-1.5 w-full max-w-md">
                    <div className="rounded-lg bg-gradient-to-b from-[#CDEFE3] via-white to-white p-9 w-full">
                        <div className="w-[92px] h-[92px] rounded-full bg-gradient-to-b from-[#DFFFF3] to-[#B7FDE4] opacity-90 flex items-center justify-center mb-10">
                            <div className="w-[66px] h-[66px] flex items-center justify-center rounded-full bg-gradient-to-b from-[#A3D9C5] to-[#27A376] shadow-[0_2px_4px_rgba(27,28,29,0.04)] text-white font-semibold">
                                <Lock color="white" size={30} />
                            </div>
                        </div>
                        {children}
                    </div>
                </article>
            </section>

            <aside className="flex-1 relative m-3">
                <Image
                    src="/authFrame.webp"
                    alt="Authentication illustration"
                    fill
                    className="object-cover rounded-xl"
                    priority
                />
            </aside>
        </div>
    );
}
