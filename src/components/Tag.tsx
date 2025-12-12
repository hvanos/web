import React, { FC } from "react";
import { twMerge } from "tailwind-merge";

interface TagProps {
  content: React.ReactNode;
  className?: string;
}

const Tag: FC<TagProps> = ({ content, className }) => {
  return (
    <span
      className={twMerge(
        "inline-flex text-blue-800 text-sm border px-3 py-1 rounded-lg tracking-tight bg-white/30 backdrop-blur-sm shadow-md shadow-inner",
        className,
      )}
    >
      {content}
    </span>
  );
};

export default Tag;
