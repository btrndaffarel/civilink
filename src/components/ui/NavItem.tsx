import type { CSSProperties } from "react";
import type { IconType } from "react-icons";

type NavItemProps = {
  icon: IconType;
  label: string;
  href: string;
  gradient1: string;
  gradient2: string;
  isExpanded: boolean;
  onMouseEnter: () => void;
};

type NavItemStyle = CSSProperties & {
  "--i": string;
  "--j": string;
};

function NavItem({
  icon: Icon,
  label,
  href,
  gradient1,
  gradient2,
  isExpanded,
  onMouseEnter,
}: NavItemProps) {
  const itemStyle: NavItemStyle = {
    "--i": gradient1,
    "--j": gradient2,
  };

  const widthClass = isExpanded
    ? "w-[96px] sm:w-[108px] lg:w-[120px]"
    : "w-[38px] sm:w-[40px] lg:w-[42px]";

  return (
    <li
      style={itemStyle}
      onMouseEnter={onMouseEnter}
      className={`
        group
        relative
        flex
        h-[38px]
        items-center
        justify-center
        overflow-hidden
        rounded-full
        transition-all
        duration-500
        ease-out

        sm:h-[40px]
        lg:h-[42px]

        ${widthClass}
      `}
    >
      <a
        href={href}
        aria-label={label}
        className="
          relative
          z-10
          flex
          h-full
          w-full
          items-center
          justify-center
        "
      >
        <div
          className={`
            absolute
            inset-0
            rounded-full
            transition-opacity
            duration-500

            ${isExpanded ? "opacity-100" : "opacity-0"}
          `}
          style={{
            background: "linear-gradient(45deg,var(--i),var(--j))",
          }}
        />

        <div
          className={`
            absolute
            top-2
            h-full
            w-full
            rounded-full
            blur-lg
            transition-opacity
            duration-500
            -z-10

            ${isExpanded ? "opacity-40" : "opacity-0"}
          `}
          style={{
            background: "linear-gradient(45deg,var(--i),var(--j))",
          }}
        />

        <span
          className={`
            absolute
            flex
            items-center
            justify-center
            text-[0.95rem]
            text-white/90
            transition-all
            duration-500

            sm:text-[1rem]
            lg:text-[1.05rem]

            ${isExpanded ? "scale-0 opacity-0" : "scale-100 opacity-100"}
          `}
        >
          <Icon />
        </span>

        <span
          className={`
            absolute
            text-[0.58rem]
            font-semibold
            uppercase
            tracking-[0.1em]
            text-white
            transition-all
            duration-500

            sm:text-[0.62rem]
            lg:text-[0.66rem]

            ${isExpanded ? "scale-100 opacity-100" : "scale-0 opacity-0"}
          `}
        >
          {label}
        </span>
      </a>
    </li>
  );
}

export default NavItem;
