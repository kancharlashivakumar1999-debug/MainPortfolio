import { profile } from "../data";
import { GravityCanvas } from "./GravityCanvas";
import { AwardIcon, DownloadIcon, MailIcon, MapPinIcon } from "./Icons";

interface HeroProps {
  dark: boolean;
}

export function Hero({ dark }: HeroProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Interactive monochrome gravity particle field */}
      <GravityCanvas dark={dark} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-glass px-4 py-1.5 font-mono text-xs text-muted backdrop-blur-md">
            <MapPinIcon width={13} height={13} className="text-fg" />
            <span>{profile.location}</span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-extrabold tracking-tight text-fg leading-[1.08] sm:text-6xl lg:text-[4.25rem]"
          >
            Hi, I&apos;m{" "}
            <span className="heading-gradient block sm:inline">
              {profile.name}
            </span>
          </h1>

          <p className="mt-4 text-lg font-semibold text-fg/90 sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted sm:text-sm">
            {profile.subtitle}
          </p>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            {profile.heroSummary}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row lg:justify-start">
            <a
              href={profile.resume}
              download={profile.resumeDownloadName}
              className="btn-sheen shadow-premium inline-flex items-center justify-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-fg"
            >
              <DownloadIcon width={17} height={17} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="btn-sheen inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-primary bg-transparent px-7 py-3.5 text-sm font-semibold text-fg hover:bg-primary hover:text-primary-fg"
            >
              <MailIcon width={17} height={17} />
              Contact Me
            </a>
          </div>
        </div>

        {/* Floating monochrome glass showcase card (matches reference float motif) */}
        <div className="mx-auto w-full max-w-sm lg:ml-auto lg:mr-0">
          <div className="float-card relative">
            {/* Soft ambient halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-fg/15 via-transparent to-fg/10 blur-2xl"
            />
            <div className="shadow-premium relative rounded-[24px] border border-line bg-bg-alt/90 p-5 backdrop-blur-xl">
              {/* Large profile photo */}
              <div className="relative overflow-hidden rounded-[18px] border border-line bg-surface">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="aspect-[4/4.2] w-full object-cover object-top"
                />
              </div>

              {/* Current project & years of experience */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-bg p-3.5">
                <div>
                  <p className="text-sm font-semibold text-fg leading-tight">
                    {profile.currentCompany}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {profile.currentPeriod} · {profile.experienceYears} exp
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg">
                  Active
                </span>
              </div>

              {/* Spotlight Award */}
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-bg p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-fg">
                  <AwardIcon width={17} height={17} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-fg">Spotlight Award</p>
                  <p className="text-[11px] text-muted">
                    Feature development &amp; platform enhancements
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
