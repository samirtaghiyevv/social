import { SquareArrowOutUpRight } from "lucide-react";
import type { FC } from "react";

interface LinkProps {
  href: string;
  icon: string;
  title: string;
}

const Link: FC<LinkProps> = ({ href, icon, title }) => {
  return (
    <a
      href={href}
      target="_blank"
      className="bg-white/20 cursor-pointer w-full max-w-200 h-15 flex gap-3 items-center justify-between rounded-2xl border border-white/40 hover:bg-white/30 hover:scale-102 transition-all duration-500 px-3"
    >
      <img src={icon} className="w-8 aspect-square" alt="icon" />
      <span className="font-medium text-white w-full">{title}</span>
      <SquareArrowOutUpRight className="text-white/30" />
    </a>
  );
};

export default Link;
