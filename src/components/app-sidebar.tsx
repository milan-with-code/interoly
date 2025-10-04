"use client";

import { useState } from "react";
import {
    ListChecks,
    ClipboardList,
    FileText,
    Minus,
    Plus,
    CircleGauge,
    Package2,
    ShoppingCart,
    Handbag,
    SlidersHorizontal,
    ChartColumn,
    Users,
    Receipt,
    PackageMinus,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const sidebarData = [
    {
        title: "Main",
        items: [
            {
                title: "Dashboard",
                url: "/dashboard",
                icon: CircleGauge,
            },
            {
                title: "Inventory",
                icon: Package2,
                children: [
                    { title: "Items", url: "/inventory/items", icon: ListChecks },
                    { title: "Inventory Adjustment", url: "/inventory/adjustment", icon: PackageMinus },
                    { title: "Inventory Count", url: "/inventory/count", icon: ClipboardList },
                ],
            },
            {
                title: "Sales",
                icon: ShoppingCart,
                children: [
                    { title: "Sales orders", url: "/sales/sales-orders", icon: ListChecks },
                    { title: "Sales Receipts", url: "/sales/sales-receipts", icon: ClipboardList },
                    { title: "Sales Analysis", url: "/sales/sales-analysis", icon: ClipboardList },
                    { title: "Payment Received", url: "/sales/payment-received", icon: ClipboardList },
                ],
            },
            {
                title: "Purchases",
                icon: Handbag,
                children: [
                    { title: "Vendors", url: "/purchases/vendors", icon: ListChecks },
                    { title: "Purchase Orders", url: "/purchases/purchase-orders", icon: ClipboardList },
                    { title: "Purchase Received", url: "/purchases/purchase-received", icon: ClipboardList },
                    { title: "Expenses", url: "/purchases/expenses", icon: ClipboardList },
                ],
            },
        ],
    },
    {
        title: "Management",
        items: [
            { title: "Documents", url: "/documents", icon: FileText },
            { title: "Integrations", url: "/integrations", icon: SlidersHorizontal },
            { title: "Report", url: "/report", icon: ChartColumn },
            { title: "Customers", url: "/customers", icon: Users },
            { title: "Invoices", url: "/report", icon: Receipt },
        ],
    },
];

export function AppSidebar() {
    const [expanded, setExpanded] = useState<string | null>(null);

    return (
        <aside className="bg-[#2B3228] p-5 rounded-xl w-60 text-white flex flex-col justify-between h-[calc(100vh-24px)]">
            <div>
                <div className="py-4 flex items-center">
                    <div className="flex items-center gap-3">
                        <Image
                            priority
                            src="/Logo.svg"
                            height={32}
                            width={32}
                            alt="Logo"
                        />
                        <h4 className="headingH5 text-white">
                            Interoly
                        </h4>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {sidebarData.map((group) => (
                        <div className="pb-5" key={group.title}>
                            <h2 className="smallRegular text-[var(--text-secondary)] pb-2">{group.title}</h2>
                            <ul className="space-y-1">
                                {group.items.map((item) =>
                                    item.children ? (
                                        <li key={item.title} className="p-1">
                                            <button
                                                className="w-full flex items-center justify-between px-2 py-1 rounded hover:bg-[#2B3228]/70"
                                                onClick={() =>
                                                    setExpanded(expanded === item.title ? null : item.title)
                                                }
                                            >
                                                <div className="flex items-center gap-2">
                                                    <item.icon className="text-[#919992]" size={20} />
                                                    <span className="smallMedium text-[var(--text-secondary)]">{item.title}</span>
                                                </div>
                                                {expanded === item.title ? (
                                                    <Minus size={18} color="#919992" />
                                                ) : (
                                                    <Plus size={18} color="#919992" />
                                                )}
                                            </button>

                                            {expanded === item.title && (
                                                <ul className="ml-6 mt-1 space-y-1">
                                                    {item.children.map((sub) => (
                                                        <li key={sub.title}>
                                                            <Link
                                                                href={sub.url}
                                                                className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#2B3228]/50 text-gray-300"
                                                            >
                                                                <sub.icon className="text-[#919992]" size={18} />
                                                                <span className="smallMedium text-[var(--text-secondary)]">{sub.title}</span>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </li>
                                    ) : (
                                        <li key={item.title} className="p-1">
                                            <Link
                                                href={item.url}
                                                className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#2B3228]/50 text-gray-300"
                                            >
                                                <item.icon className="text-[#919992]" size={20} />
                                                <span className="smallMedium text-[var(--text-secondary)]">{item.title}</span>
                                            </Link>
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
}
