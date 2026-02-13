import { ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import AirlinesCarousel from "../components/AirlinesCarousel";
import {
    FadeInUp,
    HeroFadeUp,
    HeroImageReveal,
    StaggerContainer,
    StaggerItem,
} from "../components/Animations";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      <header className="relative z-30">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <HeroFadeUp className="text-lg font-bold">Travel Agency</HeroFadeUp>
          <HeroFadeUp delay={0.1} className="hidden w-full max-w-xl md:block">
            <ul className="flex items-center justify-center gap-12 text-sm font-medium text-zinc-600">
              <li>
                <a className="text-black" href="#">
                  Flights
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Trains
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Buses
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Cabs
                </a>
              </li>
            </ul>
          </HeroFadeUp>
          <HeroFadeUp delay={0.2}>
            <button className="rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800">
              Sign In
            </button>
          </HeroFadeUp>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 pb-20 pt-6 sm:pt-12">
            <div className="relative z-0 flex w-full flex-col items-center text-center">
              <HeroFadeUp delay={0.3} className="mb-2">
                <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500 sm:text-sm">
                  READY TAKE-OFF
                </p>
              </HeroFadeUp>
              <HeroFadeUp delay={0.4} className="w-full">
                <h1 className="text-3xl font-black leading-tight tracking-wide text-black sm:text-4xl md:text-5xl lg:text-7xl xl:whitespace-nowrap">
                  CONVINIENT ONLINE
                  <br />
                  FLIGHT BOOKING SERVICES
                </h1>
              </HeroFadeUp>
              <div className="pointer-events-none absolute left-1/2 top-10 z-10 w-[300px] -translate-x-1/2 sm:top-16 sm:w-[480px] md:top-10 md:w-[640px] lg:top-8 lg:w-[900px] xl:w-[1000px]">
                <HeroImageReveal className="w-full">
                  <Image
                    src="/images/landingpg-img.png"
                    alt="Aircraft"
                    width={1000}
                    height={600}
                    priority
                    className="h-auto w-full object-contain"
                  />
                </HeroImageReveal>
              </div>
            </div>

            <HeroFadeUp
              delay={0.6}
              className="relative z-20 mt-[180px] w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] sm:mt-[220px] sm:p-6 md:mt-[280px] lg:mt-[320px]"
            >
              <div className="flex w-fit items-center gap-1 rounded-lg bg-sky-50 p-1">
                <button className="rounded-md bg-sky-300 px-6 py-2 text-xs font-bold text-white shadow-sm sm:text-sm">
                  One Way
                </button>
                <button className="rounded-md px-6 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-100 sm:text-sm">
                  Round Trip
                </button>
                <button className="rounded-md px-6 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-100 sm:text-sm">
                  Multy City
                </button>
              </div>

              <form className="mt-6 flex w-full flex-col gap-4 lg:flex-row lg:items-center">
                <div className="flex w-full flex-col gap-1 rounded-xl border border-zinc-200 px-4 py-2 lg:flex-1">
                  <label
                    className="text-xs font-bold text-zinc-400"
                    htmlFor="from"
                  >
                    From:
                  </label>
                  <select
                    id="from"
                    name="from"
                    className="w-full bg-transparent text-sm font-bold text-black outline-none"
                  >
                    <option>Tokyo, Japan</option>
                    <option>New York, USA</option>
                    <option>London, UK</option>
                  </select>
                </div>

                <div className="flex w-full flex-col gap-1 rounded-xl border border-zinc-200 px-4 py-2 lg:flex-1">
                  <label
                    className="text-xs font-bold text-zinc-400"
                    htmlFor="to"
                  >
                    To:
                  </label>
                  <select
                    id="to"
                    name="to"
                    className="w-full bg-transparent text-sm font-bold text-black outline-none"
                  >
                    <option>Berlin, Germany</option>
                    <option>Paris, France</option>
                    <option>Dubai, UAE</option>
                  </select>
                </div>

                <div className="flex w-full flex-col gap-1 rounded-xl border border-zinc-200 px-4 py-2 lg:flex-1">
                  <label
                    className="text-xs font-bold text-zinc-400"
                    htmlFor="departure"
                  >
                    Departure
                  </label>
                  <input
                    id="departure"
                    name="departure"
                    type="date"
                    defaultValue="2026-10-11"
                    className="w-full bg-transparent text-sm font-bold text-black outline-none"
                  />
                </div>

                <div className="flex w-full flex-col gap-1 rounded-xl border border-zinc-200 px-4 py-2 lg:flex-1">
                  <label
                    className="text-xs font-bold text-zinc-400"
                    htmlFor="return"
                  >
                    Return
                  </label>
                  <input
                    id="return"
                    name="return"
                    type="date"
                    defaultValue="2026-12-19"
                    className="w-full bg-transparent text-sm font-bold text-black outline-none"
                  />
                </div>

                <button
                  type="submit"
                  aria-label="Search flights"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-300 text-white shadow-lg transition hover:bg-sky-400 lg:ml-2"
                >
                  <Search className="h-6 w-6" />
                </button>
              </form>
            </HeroFadeUp>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <FadeInUp className="mb-16 text-center">
              <h2 className="text-4xl font-black uppercase tracking-tight text-black sm:text-5xl">
                Top Flight Deals
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-zinc-400">
                Discover top flight deals for elite travel experiences at
                <br className="hidden sm:block" /> unprecedented prices
              </p>
            </FadeInUp>

            <StaggerContainer className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Luxury Hotels",
                  image: "/images/img-1.jfif",
                },
                {
                  title: "Beautiful Towns",
                  image: "/images/img-2.jfif",
                },
                {
                  title: "Scenic Adventures",
                  image: "/images/img-3.jfif",
                },
              ].map((item, index) => (
                <StaggerItem
                  key={index}
                  className="group relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-zinc-100"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />

                  <div className="absolute bottom-10 left-8 z-10">
                    <h3 className="w-min text-3xl font-bold leading-tight text-white">
                      {item.title}
                    </h3>
                  </div>

                  {/* Corner Button with Inverted Radius */}
                  <div className="absolute bottom-0 right-0 z-20 h-20 w-20 rounded-tl-[2.5rem] bg-white p-2">
                    <div className="flex h-full w-full items-center justify-center rounded-[1.8rem] bg-sky-300 transition-colors group-hover:bg-sky-400">
                      <ArrowUpRight className="h-8 w-8 text-white" />
                    </div>

                    {/* Top Connector */}
                    <div className="absolute -top-10 right-0 h-10 w-10 bg-transparent">
                      <div className="absolute bottom-0 right-0 h-full w-full rounded-br-[2.5rem] shadow-[10px_10px_0_10px_#fff]"></div>
                    </div>

                    {/* Left Connector */}
                    <div className="absolute bottom-0 -left-10 h-10 w-10 bg-transparent">
                      <div className="absolute bottom-0 right-0 h-full w-full rounded-br-[2.5rem] shadow-[10px_10px_0_10px_#fff]"></div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <FadeInUp
              delay={0.2}
              className="mx-auto mt-16 max-w-4xl text-center text-xs font-medium leading-relaxed text-zinc-300"
            >
              Worem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu
              turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus
              nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum
              tellus elit sed risus. Maecenas eget condimentum velit, sit amet
              feugiat lectus. Class aptent taciti sociosqu ad litora torquent
              per conubia nostra, per inceptos himenaeos. Praesent auctor purus
              luctus enim egestas, ac scelerisque ante pulvinar. Donec ut
              rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur
              vel bibendum lorem. Morbi convallis convallis diam sit amet
              lacinia. Aliquam in elementum tellus.
            </FadeInUp>
          </div>
        </section>

        <section className="bg-white pb-20 pt-10">
          <div className="mx-auto max-w-7xl px-6">
            <FadeInUp className="mb-16 text-center">
              <h2 className="text-4xl font-black uppercase tracking-tight text-black sm:text-5xl">
                Most Popular Airlines
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-zinc-400">
                Discover top flight deals for elite travel experiences at
                <br className="hidden sm:block" /> unprecedented prices
              </p>
            </FadeInUp>

            <FadeInUp delay={0.1} className="w-full">
              <AirlinesCarousel />
            </FadeInUp>

            <FadeInUp
              delay={0.2}
              className="mx-auto mt-20 max-w-4xl text-center text-xs font-medium leading-relaxed text-zinc-300"
            >
              Corem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu
              turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus
              nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum
              tellus elit sed risus. Maecenas eget condimentum velit, sit amet
              feugiat lectus. Class aptent taciti sociosqu ad litora torquent
              per conubia nostra, per inceptos himenaeos. Praesent auctor purus
              luctus enim egestas, ac scelerisque ante pulvinar. Donec ut
              rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur
              vel bibendum lorem. Morbi convallis convallis diam sit amet
              lacinia. Aliquam in elementum tellus.
            </FadeInUp>
          </div>
        </section>
      </main>
    </div>
  );
}
