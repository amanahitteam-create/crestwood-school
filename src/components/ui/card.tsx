import type { ReactNode } from "react";

export const ImageCard = ({
  image,
  title,
  meta,
  children,
}: {
  image: string;
  title: string;
  meta?: string;
  children?: ReactNode;
}) => (
  <article className="card flex h-full flex-col">
    <img src={image} alt="" className="h-52 w-full object-cover" />
    <div className="flex flex-1 flex-col gap-2 p-6 md:p-7">
      <h3 className="font-display text-[22px] font-semibold leading-7 text-navy">
        {title}
      </h3>
      {meta && <p className="text-xs font-medium text-slate">{meta}</p>}
      {children && (
        <div className="text-sm leading-6 text-slate">{children}</div>
      )}
    </div>
  </article>
);

export const FeatureCard = ({
  title,
  children,
  icon,
}: {
  title: string;
  children: ReactNode;
  icon?: string;
}) => (
  <article className="card h-full p-7 md:p-9">
    {icon && (
      <span className="mb-6 grid size-11 place-items-center rounded-xl bg-tint-2">
        <img src={icon} alt="" className="size-[22px]" />
      </span>
    )}
    <h3 className="font-display text-[22px] font-semibold leading-7 text-navy">
      {title}
    </h3>
    <div className="mt-3 text-sm leading-6 text-slate">{children}</div>
  </article>
);
