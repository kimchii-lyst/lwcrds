
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Boxes,
    Building2,
    ClipboardList,
    Package,
    ReceiptText,
    Warehouse,
} from 'lucide-react';

const features = [
    {
        number: '01',
        title: 'Shipment Management',
        description: 'Manage incoming and outgoing cargo with organized shipment records.',
        icon: Package,
    },
    {
        number: '02',
        title: 'Company Records',
        description: 'Keep sender and receiver information organized in one place.',
        icon: Building2,
    },
    {
        number: '03',
        title: 'Warehouse Bays',
        description: 'Organize warehouse storage locations and monitor bay availability.',
        icon: Warehouse,
    },
    {
        number: '04',
        title: 'Cargo Categories',
        description: 'Maintain cargo classifications and corresponding storage rates.',
        icon: Boxes,
    },
    {
        number: '05',
        title: 'Billing Statements',
        description: 'Keep shipment billing information accessible and organized.',
        icon: ReceiptText,
    },
];

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="LWCRDS | Logistics Management">
                <meta
                    name="description"
                    content="A centralized logistics warehouse system for managing cargo receiving, dispatch, and billing records."
                />
            </Head>

            <main className="min-h-screen overflow-hidden bg-[#F7F7F2] text-[#202923]">
                {/* Navigation */}
                <header className="relative z-20 border-b border-[#E7E9E1] bg-[#F7F7F2]">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
                        <Link href={route('home')} className="flex items-center gap-3">
                            <div className="flex size-11 items-center justify-center rounded-xl bg-[#173B2B] text-white">
                                <Package size={23} strokeWidth={2} />
                            </div>

                            <div>
                                <p className="text-lg leading-none font-bold tracking-tight text-[#173B2B]">
                                    LWCRDS
                                </p>
                                <p className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#7B887E]">
                                    LOGISTICS MANAGEMENT
                                </p>
                            </div>
                        </Link>

                        <nav className="flex items-center gap-3">
                            <a
                                href="#features"
                                className="hidden px-4 py-2 text-sm font-medium text-[#68736B] transition hover:text-[#173B2B] sm:inline-block"
                            >
                                Features
                            </a>

                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#173B2B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#24543D]"
                                >
                                    Dashboard
                                    <ArrowUpRight size={16} />
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="rounded-lg px-4 py-3 text-sm font-semibold text-[#173B2B] transition hover:bg-[#EAEDE5]"
                                    >
                                        Log in
                                    </Link>

                                    <Link
                                        href={route('register')}
                                        className="inline-flex items-center gap-2 rounded-lg bg-[#173B2B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#24543D]"
                                    >
                                        Get Started
                                        <ArrowRight size={16} />
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero */}
                <section className="relative">
                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-28">
                        <div className="relative z-10">
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DCE5D9] bg-[#EDF2E9] px-4 py-2 text-[11px] font-bold tracking-[0.13em] text-[#42694D]">
                                <span className="size-2 rounded-full bg-[#6B9B73]" />
                                LOGISTICS & WAREHOUSE MANAGEMENT
                            </div>

                            <h1 className="max-w-2xl text-5xl leading-[1.08] font-semibold tracking-tight text-[#202923] sm:text-6xl lg:text-7xl">
                                Moving cargo.
                                <br />
                                <span className="text-[#527A5D]">
                                    Managing progress.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[#778078] sm:text-lg">
                                A centralized system designed to organize warehouse
                                operations, manage cargo receiving and dispatch, and
                                keep shipment records in order.
                            </p>

                            <div className="mt-10 flex flex-wrap items-center gap-4">
                                <Link
                                    href={auth.user ? route('dashboard') : route('login')}
                                    className="inline-flex items-center gap-3 rounded-xl bg-[#173B2B] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#173B2B]/10 transition hover:-translate-y-0.5 hover:bg-[#24543D]"
                                >
                                    {auth.user ? 'Open Dashboard' : 'Explore the System'}
                                    <ArrowRight size={17} />
                                </Link>

                                <a
                                    href="#features"
                                    className="inline-flex items-center gap-2 rounded-xl border border-[#DDE2D9] px-6 py-4 text-sm font-semibold text-[#425248] transition hover:bg-white"
                                >
                                    Discover Features
                                </a>
                            </div>

                            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#E1E5DC] pt-7">
                                <div>
                                    <p className="text-sm font-bold text-[#294B34]">Organized</p>
                                    <p className="mt-1 text-xs text-[#89928A]">Cargo records</p>
                                </div>
                                <div className="h-9 w-px bg-[#DDE2D9]" />
                                <div>
                                    <p className="text-sm font-bold text-[#294B34]">Centralized</p>
                                    <p className="mt-1 text-xs text-[#89928A]">Warehouse data</p>
                                </div>
                                <div className="h-9 w-px bg-[#DDE2D9]" />
                                <div>
                                    <p className="text-sm font-bold text-[#294B34]">Accessible</p>
                                    <p className="mt-1 text-xs text-[#89928A]">Billing records</p>
                                </div>
                            </div>
                        </div>

                        {/* Warehouse-inspired visual */}
                        <div className="relative mx-auto w-full max-w-xl">
                            <div className="absolute -right-8 -top-8 size-40 rounded-full bg-[#DCE8D8] blur-3xl" />
                            <div className="absolute -bottom-8 -left-8 size-40 rounded-full bg-[#E5E8D9] blur-3xl" />

                            <div className="relative overflow-hidden rounded-[2rem] bg-[#173B2B] p-7 text-white shadow-2xl shadow-[#173B2B]/15 sm:p-10">
                                <div className="absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
                                <div className="absolute -right-8 -top-8 size-48 rounded-full border border-white/10" />

                                <div className="relative z-10 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-semibold tracking-[0.17em] text-white/55">
                                            SYSTEM OVERVIEW
                                        </p>
                                        <h2 className="mt-2 text-xl font-semibold">
                                            Warehouse Operations
                                        </h2>
                                    </div>

                                    <div className="flex size-12 items-center justify-center rounded-xl bg-white/10">
                                        <Warehouse size={25} className="text-[#B7D2B6]" />
                                    </div>
                                </div>

                                <div className="relative z-10 mt-12 grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                                        <Package size={23} className="text-[#B7D2B6]" />
                                        <p className="mt-8 text-sm font-semibold">Shipments</p>
                                        <p className="mt-1 text-xs text-white/50">Cargo records</p>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                                        <Building2 size={23} className="text-[#B7D2B6]" />
                                        <p className="mt-8 text-sm font-semibold">Companies</p>
                                        <p className="mt-1 text-xs text-white/50">Business records</p>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                                        <Warehouse size={23} className="text-[#B7D2B6]" />
                                        <p className="mt-8 text-sm font-semibold">Warehouse Bays</p>
                                        <p className="mt-1 text-xs text-white/50">Storage locations</p>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                                        <ClipboardList size={23} className="text-[#B7D2B6]" />
                                        <p className="mt-8 text-sm font-semibold">Billing</p>
                                        <p className="mt-1 text-xs text-white/50">Statement records</p>
                                    </div>
                                </div>

                                <div className="relative z-10 mt-5 flex items-center justify-between rounded-xl bg-[#A8C7A8] px-5 py-4 text-[#173B2B]">
                                    <div>
                                        <p className="text-xs font-semibold tracking-wide">
                                            ONE CENTRALIZED WORKSPACE
                                        </p>
                                        <p className="mt-1 text-sm font-bold">
                                            Everything in order.
                                        </p>
                                    </div>
                                    <ArrowUpRight size={21} />
                                </div>
                            </div>

                            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-[#E5E8E0] bg-white p-4 shadow-xl sm:flex">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-[#EDF2E9] text-[#42694D]">
                                    <Boxes size={21} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-[#27392D]">
                                        Organized Operations
                                    </p>
                                    <p className="mt-1 text-[10px] text-[#8A948B]">
                                        Manage with clarity
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section id="features" className="border-t border-[#E7E9E1] bg-white py-20 lg:py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-10">
                        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                            <div>
                                <p className="text-xs font-bold tracking-[0.2em] text-[#64836A]">
                                    SYSTEM CAPABILITIES
                                </p>
                                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#202923] sm:text-4xl">
                                    Everything your operations need.
                                </h2>
                            </div>

                            <p className="max-w-md text-sm leading-7 text-[#828B83]">
                                Access the essential tools for managing cargo,
                                warehouse information, company records, and billing.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <article
                                        key={feature.number}
                                        className="group rounded-2xl border border-[#E7EAE3] bg-[#FBFCF9] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C8D8C8] hover:bg-[#F4F7F1]"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex size-12 items-center justify-center rounded-xl bg-[#EAF0E7] text-[#42694D] transition group-hover:bg-[#173B2B] group-hover:text-white">
                                                <Icon size={23} />
                                            </div>
                                            <span className="text-xs font-semibold tracking-widest text-[#A6AEA5]">
                                                {feature.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-8 text-lg font-semibold text-[#29372D]">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-[#818B82]">
                                            {feature.description}
                                        </p>

                                        <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#527A5D]">
                                            SYSTEM MODULE
                                            <ArrowUpRight size={14} />
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Call to action */}
                <section className="bg-[#173B2B] px-6 py-16 text-white lg:px-10 lg:py-20">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
                        <div>
                            <p className="text-xs font-bold tracking-[0.2em] text-[#B7D2B6]">
                                GET STARTED
                            </p>
                            <h2 className="mt-4 max-w-xl text-3xl leading-tight font-semibold sm:text-4xl">
                                Bring your warehouse operations together.
                            </h2>
                            <p className="mt-4 max-w-lg text-sm leading-7 text-white/60">
                                Access LWCRDS and manage your logistics records in one
                                centralized workspace.
                            </p>
                        </div>

                        <Link
                            href={auth.user ? route('dashboard') : route('register')}
                            className="inline-flex w-fit items-center gap-3 rounded-xl bg-[#B7D2B6] px-7 py-4 text-sm font-bold text-[#173B2B] transition hover:-translate-y-0.5 hover:bg-white"
                        >
                            {auth.user ? 'Go to Dashboard' : 'Create an Account'}
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-[#112D21] px-6 py-7 text-white/50 lg:px-10">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs sm:flex-row sm:items-center">
                        <p>© {new Date().getFullYear()} LWCRDS. All rights reserved.</p>
                        <p>Logistics Warehouse Cargo Receiving & Dispatch System</p>
                    </div>
                </footer>
            </main>
        </>
    );
}
