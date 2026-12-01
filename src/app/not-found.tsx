
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#081719] px-6 py-20 text-[#F1F7F5]">

            {/* Atmospheric background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute left-1/2 top-[42%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#087F8C]/15 blur-[140px]" />

                <div
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(101,230,210,0.12) 1px, transparent 1px),
              linear-gradient(90deg, rgba(101,230,210,0.12) 1px, transparent 1px)
            `,
                        backgroundSize: "72px 72px",
                        maskImage: "linear-gradient(to bottom, black, transparent 85%)",
                    }}
                />

                <div className="absolute bottom-0 h-px w-full bg-gradient-to-r from-transparent via-[#65E6D2]/30 to-transparent" />
            </div>

            {/* Content */}
            <section className="relative z-10 mx-auto w-full max-w-3xl text-center">

                {/* System indicator */}
                <div className="mb-12 flex items-center justify-center gap-3">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#65E6D2] shadow-[0_0_12px_#65E6D2]" />
                    <span className="font-mono text-[10px] tracking-[0.3em] text-[#12B8A6]">
                        SIGNAL INTERRUPTED / ERROR 404
                    </span>
                </div>

                {/* 404 typography */}
                <div className="relative">
                    <div className="absolute inset-0 flex items-center justify-center font-mono text-[clamp(9rem,30vw,20rem)] font-bold leading-none text-[#087F8C]/10 blur-2xl">
                        404
                    </div>

                    <h1 className="relative select-none font-mono text-[clamp(9rem,30vw,20rem)] font-bold leading-[0.8] tracking-[-0.09em] text-transparent bg-gradient-to-b from-[#B2F5E9] via-[#65E6D2] to-[#087F8C] bg-clip-text">
                        404
                    </h1>
                </div>

                {/* Divider */}
                <div className="mx-auto my-12 flex max-w-[180px] items-center gap-3">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#12B8A6]/60" />
                    <span className="h-1.5 w-1.5 rotate-45 border border-[#65E6D2]" />
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#12B8A6]/60" />
                </div>

                {/* Message */}
                <p className="mb-4 font-mono text-[10px] tracking-[0.25em] text-[#12B8A6]">
                    UNKNOWN DESTINATION
                </p>

                <h2 className="text-3xl font-normal tracking-tight text-[#F1F7F5] sm:text-5xl">
                    Somewhere beyond
                    <span className="block mt-2 font-serif italic text-[#65E6D2]">
                        the coordinates.
                    </span>
                </h2>

                <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-[#A5BCB8]">
                    The page you&apos;re looking for seems to have drifted
                    beyond this little corner of the internet.
                    Let&apos;s get you back on track.
                </p>

                {/* Navigation */}
                <Link
                    href="/"
                    className="group mx-auto mt-10 inline-flex items-center gap-4 border border-[#65E6D2]/30 bg-[#102629]/70 px-7 py-4 font-mono text-[10px] tracking-[0.15em] text-[#B2F5E9] transition-all duration-300 hover:border-[#65E6D2] hover:bg-[#163438] hover:shadow-[0_0_30px_rgba(101,230,210,0.12)]"
                >
                    <span className="transition-transform duration-300 group-hover:-translate-x-1">
                        ←
                    </span>
                    RETURN TO ORIGIN
                    <span className="text-[#12B8A6] transition-transform duration-300 group-hover:translate-x-1">
                        ↗
                    </span>
                </Link>

                {/* Footer */}
                <div className="mt-24 flex flex-col items-center gap-3">
                    <div className="h-px w-12 bg-[#65E6D2]/20" />
                    <p className="font-mono text-[9px] tracking-[0.22em] text-[#A5BCB8]/50">
                        AKSHAT KUMAR SINHA
                    </p>
                    <p className="font-mono text-[8px] tracking-[0.18em] text-[#12B8A6]/60">
                        EXPLORING THE UNKNOWN
                    </p>
                </div>
            </section>
        </main>
    );
}
