import type { ReactNode } from "react";

type FeatureCardProp = {
  icon: ReactNode;
  title: String;
  description: String;
};

const FeatureCard = ({ icon, title, description }: FeatureCardProp) => {
  return (
    <>
      <div className="border border-slate-100 rounded-xl px-5 py-10 shadow-sm flex gap-5 items-center text-center justify-center hover:shadow-sm hover:border-slate-200">
        <span className="text-3xl md:text-5xl text-violet-600 p-5 bg-violet-100 rounded-full">
          {icon}
        </span>
        <div>
          <p className="font-semibold text-xl md:text-2xl">{title}</p>
          <p className="text-slate-500 w-xs">{description}</p>
        </div>
      </div>
    </>
  );
};
export default FeatureCard;
