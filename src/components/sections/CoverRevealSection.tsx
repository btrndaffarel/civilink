import { useState } from "react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiUser } from "react-icons/fi";
import {
  FaFacebookF,
  FaFolderOpen,
  FaHardHat,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

import heroBg from "../../assets/images/hero-bg.png";

type SpecialistCard = {
  title: string;
  label: string;
  meta: string;
  description: string;
  icon: IconType;
};

const specialistCards: SpecialistCard[] = [
  {
    title: "Specialist",
    label: "Civil Engineering",
    meta: "Available 24 hrs",
    description:
      "Connect with civil specialists for structured project support.",
    icon: FaHardHat,
  },
  {
    title: "Portfolio",
    label: "Our Project",
    meta: "Project documentation",
    description:
      "Explore selected project documentation and execution records.",
    icon: FaFolderOpen,
  },
];

const engineers = [
  {
    name: "Rayhan Dika",
    role: "Structural Engineer",
  },
  {
    name: "M. Ghifari",
    role: "BIM Engineer",
  },
];

type SocialItem = {
  label: string;
  href: string;
  icon: IconType;
  brandColor: string;
};

const socialItems: SocialItem[] = [
  {
    label: "Facebook",
    href: "#",
    icon: FaFacebookF,
    brandColor: "#3b5999",
  },
  {
    label: "Twitter",
    href: "#",
    icon: FaTwitter,
    brandColor: "#55acee",
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
    brandColor: "#0077b5",
  },
  {
    label: "Instagram",
    href: "#",
    icon: FaInstagram,
    brandColor: "#d62976",
  },
];

const engineerGradients = [
  "linear-gradient(315deg, #d6a55a, #b45309)",
  "linear-gradient(315deg, #292524, #d6a55a)",
];

function SocialIconButton({ href, icon: Icon, label, brandColor }: SocialItem) {
  return (
    <li className="list-none">
      <a
        href={href}
        aria-label={label}
        className="
          group
          relative
          flex
          h-11
          w-11
          items-center
          justify-center
          overflow-hidden
          rounded-full
          border-2
          border-white
          bg-white
          shadow-[0_10px_25px_rgba(0,0,0,0.08)]
          transition-all
          duration-500

          sm:h-12
          sm:w-12
        "
      >
        <span
          className="
            absolute
            left-0
            top-full
            z-0
            h-full
            w-full
            transition-all
            duration-500
            group-hover:top-0
          "
          style={{ backgroundColor: brandColor }}
        />

        <span
          className="
            relative
            z-10
            text-base
            text-neutral-800
            transition-all
            duration-500
            group-hover:rotate-[360deg]
            group-hover:text-white
          "
        >
          <Icon />
        </span>
      </a>
    </li>
  );
}

type InfoSlideCardProps = SpecialistCard & {
  isActive: boolean;
  onToggle: () => void;
};

function InfoSlideCard({
  title,
  label,
  meta,
  description,
  icon: Icon,
  isActive,
  onToggle,
}: InfoSlideCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onToggle();
        }
      }}
      className={`
        group/card
        relative
        w-full
        max-w-[380px]
        cursor-pointer
        overflow-hidden
        rounded-[1.6rem]
        border
        border-neutral-200
        bg-white/92
        p-5
        shadow-[0_18px_60px_rgba(0,0,0,0.08)]
        backdrop-blur-md
        transition-all
        duration-500
        ease-out

        ${isActive ? "h-[245px]" : "h-[132px]"}
        hover:h-[245px]
      `}
    >
      <div
        className={`
          flex
          items-center
          gap-5
          transition-all
          duration-500
          ease-out

          ${isActive ? "-translate-y-1" : ""}
          group-hover/card:-translate-y-1
        `}
      >
        <div
          className={`
            flex
            h-14
            w-14
            shrink-0
            items-center
            justify-center
            rounded-2xl
            bg-amber-50
            text-2xl
            text-amber-700
            ring-1
            ring-amber-700/10
            transition-all
            duration-500

            ${isActive ? "bg-amber-700 text-white" : ""}
            group-hover/card:bg-amber-700
            group-hover/card:text-white
          `}
        >
          <Icon />
        </div>

        <div>
          <p
            className="
              text-[1.65rem]
              font-black
              uppercase
              leading-none
              tracking-[-0.04em]
              text-amber-700

              sm:text-[1.9rem]
            "
          >
            {title}
          </p>

          <p
            className="
              mt-3
              text-xs
              font-semibold
              uppercase
              tracking-[0.18em]
              text-neutral-700
            "
          >
            {label}
          </p>
        </div>
      </div>

      <div
        className={`
          mt-6
          h-px
          w-full
          origin-left
          bg-neutral-200
          transition-transform
          duration-500
          ease-out

          ${isActive ? "scale-x-100" : "scale-x-0"}
          group-hover/card:scale-x-100
        `}
      />

      <div
        className={`
          transition-all
          duration-500
          ease-out

          ${isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}
          group-hover/card:translate-y-0
          group-hover/card:opacity-100
        `}
      >
        <h3
          className="
            mt-5
            text-sm
            font-black
            uppercase
            tracking-[0.14em]
            text-neutral-900
          "
        >
          {meta}
        </h3>

        <p
          className="
            mt-3
            max-w-[18rem]
            text-sm
            leading-6
            text-neutral-500
          "
        >
          {description}
        </p>

        <span className="mt-4 block h-1 w-8 rounded-full bg-amber-700" />
      </div>
    </div>
  );
}

type EngineerGlassCardProps = {
  name: string;
  role: string;
  index: number;
  isActive: boolean;
  onToggle: () => void;
};

function EngineerGlassCard({
  name,
  role,
  index,
  isActive,
  onToggle,
}: EngineerGlassCardProps) {
  const gradient = engineerGradients[index % engineerGradients.length];

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onToggle();
        }
      }}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 0.65,
        delay: 0.12 + index * 0.1,
        ease: [0.19, 1, 0.22, 1],
      }}
      className="
        group
        relative
        flex
        min-h-[330px]
        cursor-pointer
        items-center
        justify-center
        overflow-visible
        rounded-[1.5rem]
        py-8
      "
    >
      <div
        className={`
          absolute
          top-0
          h-full
          rounded-xl
          transition-all
          duration-500

          ${
            isActive
              ? "left-5 w-[calc(100%_-_90px)] skew-x-0"
              : "left-12 w-1/2 skew-x-[15deg]"
          }

          group-hover:left-5
          group-hover:w-[calc(100%_-_90px)]
          group-hover:skew-x-0
        `}
        style={{ background: gradient }}
      />

      <motion.div
        animate={{
          y: [10, -8, 10],
          x: [0, -8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`
          absolute
          z-20
          rounded-xl
          border
          border-white/20
          bg-white/15
          opacity-0
          backdrop-blur-md
          transition-all
          duration-500

          ${
            isActive
              ? "-top-8 left-12 h-20 w-20 opacity-100"
              : "left-0 top-0 h-0 w-0 opacity-0"
          }

          group-hover:-top-8
          group-hover:left-12
          group-hover:h-20
          group-hover:w-20
          group-hover:opacity-100
        `}
      />

      <motion.div
        animate={{
          y: [-8, 10, -8],
          x: [0, 8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: -1,
        }}
        className={`
          absolute
          z-20
          rounded-xl
          border
          border-white/20
          bg-white/15
          opacity-0
          backdrop-blur-md
          transition-all
          duration-500

          ${
            isActive
              ? "-bottom-8 right-12 h-20 w-20 opacity-100"
              : "bottom-0 right-0 h-0 w-0 opacity-0"
          }

          group-hover:-bottom-8
          group-hover:right-12
          group-hover:h-20
          group-hover:w-20
          group-hover:opacity-100
        `}
      />

      <div
        className={`
          relative
          z-10
          w-[86%]
          rounded-xl
          border
          border-white/20
          bg-neutral-950/55
          p-5
          text-white
          backdrop-blur-md
          transition-all
          duration-500

          ${isActive ? "-translate-x-5 px-6 py-8" : ""}

          group-hover:-translate-x-5
          group-hover:px-6
          group-hover:py-8
        `}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p
              className="
                text-xs
                font-black
                uppercase
                tracking-[0.18em]
                text-amber-200
              "
            >
              {name}
            </p>

            <p
              className="
                mt-2
                text-[0.68rem]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-white/50
              "
            >
              Civilink Talent
            </p>
          </div>

          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-white/15
              text-amber-200
              ring-1
              ring-white/15
            "
          >
            <FiUser className="text-2xl" />
          </div>
        </div>

        <div className="my-7 h-px w-full bg-white/15" />

        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.04em]">
          {role}
        </h3>

        <p className="mt-4 text-sm leading-6 text-white/60">
          Responsible for supporting project clarity, technical coordination,
          and structured execution across civil engineering workflows.
        </p>

        <a
          href="#"
          onClick={(event) => event.stopPropagation()}
          className="
            mt-6
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-white
            px-4
            py-2
            text-xs
            font-bold
            uppercase
            tracking-[0.14em]
            text-neutral-950
            transition
            duration-300
            hover:bg-amber-200
          "
        >
          View Role
          <FiArrowUpRight />
        </a>
      </div>
    </motion.div>
  );
}

function CoverRevealSection() {
  const [activeInfoCard, setActiveInfoCard] = useState<number | null>(null);
  const [activeEngineerCard, setActiveEngineerCard] = useState<number | null>(
    null,
  );

  return (
    <section
      id="intro-reveal"
      className="
        relative
        z-20
        min-h-screen
        overflow-hidden
        rounded-t-[2rem]
        bg-white
        text-neutral-950
        shadow-[0_-40px_100px_rgba(0,0,0,0.24)]

        sm:rounded-t-[2.5rem]
        lg:rounded-t-[3rem]
      "
    >
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-7xl
          grid-cols-1
          gap-6
          px-5
          py-20

          sm:px-8
          sm:py-24

          lg:grid-cols-[0.95fr_1.05fr]
          lg:items-stretch
          lg:gap-8
          lg:px-12
        "
      >
        <div
          className="
            relative
            flex
            h-full
            min-h-[620px]
            overflow-hidden
            rounded-[1.75rem]
            bg-neutral-100

            lg:min-h-[740px]
          "
        >
          <img
            src={heroBg}
            alt="Civil engineering construction site"
            draggable={false}
            className="
              pointer-events-none
              absolute
              inset-0
              h-full
              w-full
              select-none
              object-cover
              grayscale
            "
          />

          <div className="pointer-events-none absolute inset-0 bg-white/35" />

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-white
              via-white/40
              to-transparent
            "
          />

          <div
            className="
              relative
              z-10
              flex
              h-full
              w-full
              flex-col
              justify-between
              p-5

              sm:p-7
              lg:p-8
            "
          >
            <div className="space-y-2">
              {specialistCards.map((item, index) => (
                <InfoSlideCard
                  key={item.title}
                  {...item}
                  isActive={activeInfoCard === index}
                  onToggle={() =>
                    setActiveInfoCard((current) =>
                      current === index ? null : index,
                    )
                  }
                />
              ))}
            </div>

            <div className="mt-8">
              <div className="mb-5 flex flex-wrap gap-3">
                <button
                  className="
                    flex
                    w-fit
                    items-center
                    gap-3
                    rounded-full
                    bg-white
                    px-5
                    py-3
                    text-sm
                    font-bold
                    text-amber-700
                    shadow-[0_14px_40px_rgba(0,0,0,0.08)]
                    transition
                    duration-300
                    hover:bg-neutral-950
                    hover:text-white
                  "
                >
                  Join us
                  <FiArrowUpRight />
                </button>

                <button
                  className="
                    flex
                    w-fit
                    items-center
                    gap-3
                    rounded-full
                    bg-white
                    px-5
                    py-3
                    text-sm
                    font-bold
                    text-amber-700
                    shadow-[0_14px_40px_rgba(0,0,0,0.08)]
                    transition
                    duration-300
                    hover:bg-neutral-950
                    hover:text-white
                  "
                >
                  Review
                  <FiArrowUpRight />
                </button>
              </div>

              <ul className="flex flex-wrap gap-3">
                {socialItems.map((item) => (
                  <SocialIconButton key={item.label} {...item} />
                ))}
              </ul>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 54 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.85,
            delay: 0.08,
            ease: [0.19, 1, 0.22, 1],
          }}
          className="
            grid
            h-full
            min-h-[620px]
            grid-rows-[auto_1fr]
            gap-6

            lg:min-h-[740px]
          "
        >
          <div>
            <p
              className="
                mb-4
                text-xs
                font-semibold
                uppercase
                tracking-[0.28em]
                text-amber-700
              "
            >
              Civilink Team Network
            </p>

            <h2
              className="
                max-w-3xl
                text-4xl
                font-semibold
                leading-[0.98]
                tracking-[-0.05em]
                text-neutral-950

                sm:text-5xl
                lg:text-6xl
              "
            >
              Connecting specialists, projects, and field execution.
            </h2>
          </div>

          <div
            className="
              grid
              grid-cols-1
              items-center
              gap-5

              sm:grid-cols-2
            "
          >
            {engineers.map((engineer, index) => (
              <EngineerGlassCard
                key={engineer.name}
                name={engineer.name}
                role={engineer.role}
                index={index}
                isActive={activeEngineerCard === index}
                onToggle={() =>
                  setActiveEngineerCard((current) =>
                    current === index ? null : index,
                  )
                }
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CoverRevealSection;
