
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Boxes, Package, Warehouse } from 'lucide-react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: AuthLayoutProps) {
    return (
        <main className="min-h-svh bg-[#F7F7F2] lg:grid lg:grid-cols-[1fr_1fr]">
            {/* Branding panel */}
            <section className="relative hidden min-h-svh flex-col justify-between overflow-hidden bg-[#173B2B] p-10 text-white lg:flex xl:p-14">
                <div className="absolute -right-32 -top-32 size-[480px] rounded-full border border-white/10" />
                <div className="absolute -right-20 -top-20 size-[350px] rounded-full border border-white/10" />
                <div className="absolute -bottom-40 -left-32 size-[450px] rounded-full bg-[#28563E]/50 blur-3xl" />

                <Link href={route('home')} className="relative z-10 flex w-fit items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-white text-[#173B2B]">
                        <Package size={23} strokeWidth={2.2} />
                    </div>
                    <div>
                        <p className="text-lg font-bold tracking-tight">LWCRDS</p>
                        <p className="text-[10px] font-medium tracking-[0.2em] text-white/60">
                            WAREHOUSE MANAGEMENT
                        </p>
                    </div>
                </Link>

                <div className="relative z-10 my-16 max-w-xl">
                    <div className="mb-6 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white/80">
                        <span className="size-2 rounded-full bg-[#A8D5B5]" />
                        LOGISTICS MANAGEMENT SYSTEM
                    </div>

                    <h1 className="text-5xl leading-[1.12] font-semibold tracking-tight xl:text-6xl">
                        Moving cargo.
                        <br />
                        <span className="text-[#A8D5B5]">Managing progress.</span>
                    </h1>

                    <p className="mt-6 max-w-md text-base leading-7 text-white/65">
                        A centralized workspace for managing warehouse operations, cargo receiving,
                        dispatch, and billing records.
                    </p>

                    <div className="mt-12 grid max-w-md grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5">
                            <Warehouse className="mb-5 text-[#A8D5B5]" size={24} />
                            <p className="text-sm font-semibold">Warehouse</p>
                            <p className="mt-1 text-xs text-white/55">Organized storage records</p>
                        </div>

                        <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5">
                            <Boxes className="mb-5 text-[#A8D5B5]" size={24} />
                            <p className="text-sm font-semibold">Cargo tracking</p>
                            <p className="mt-1 text-xs text-white/55">Receiving and dispatch</p>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between text-xs text-white/45">
                    <span>LWCRDS · Logistics Warehouse System</span>
                    <span>Built for organized operations.</span>
                </div>
            </section>

            {/* Form panel */}
            <section className="flex min-h-svh flex-col">
                <header className="flex items-center justify-between p-6 lg:justify-end lg:px-10 lg:py-8">
                    <Link href={route('home')} className="flex items-center gap-2 lg:hidden">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-[#173B2B] text-white">
                            <Package size={19} />
                        </div>
                        <span className="font-bold tracking-tight text-[#173B2B]">LWCRDS</span>
                    </Link>

                    <Link
                        href={route('home')}
                        className="group flex items-center gap-2 text-sm font-medium text-[#647168] transition hover:text-[#173B2B]"
                    >
                        Back to home
                        <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                </header>

                <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
                    <div className="w-full max-w-md">
                        <div className="mb-8">
                            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#527A5D]">
                                ACCOUNT ACCESS
                            </p>
                            <h2 className="text-3xl font-semibold tracking-tight text-[#202923] sm:text-4xl">
                                {title}
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-[#788179]">
                                {description}
                            </p>
                        </div>

                        {children}
                    </div>
                </div>

                <footer className="px-6 py-6 text-center text-xs text-[#929A92]">
                    © {new Date().getFullYear()} LWCRDS. All rights reserved.
                </footer>
            </section>
        </main>
    );
}