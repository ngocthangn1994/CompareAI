import Badge from "../ui/Badge";
import aiComparePreview from "../../assets/compare_preview.png";
import { Link } from "react-router";
import { motion } from "motion/react";
const HeroSection = () => {
  return (
    <div className="grid grid-cols-1 items-center text-center gap-8 md:grid-cols-[0.5fr_0.7fr]">
      <div className="border-r-50 border-violet-500 rounded-full hover:border-violet-600">
        <Badge>One prompt. Multiple perspectives.</Badge>

        <h1 className="text-5xl font-bold md:text-7xl">
          Better answers <br />
          start with <br />
          <span className="text-violet-600">comparison.</span>
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          Ask once. Compare AI responses side by side.
          <br />
          Choose what works best for you.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.8 }}
          className="mt-4"
        >
          <Link
            to="/compare"
            className="inline-block rounded-xl bg-violet-600 px-5 py-3 text-xl font-semibold text-white hover:bg-violet-700"
          >
            Start comparing
          </Link>
        </motion.button>
      </div>

      <div className="flex justify-center">
        <img
          src={aiComparePreview}
          alt="Brainbattle AI dashboard comparing responses from different AI models"
          className="h-auto w-full max-w-[600px]"
        />
      </div>
    </div>
  );
};

export default HeroSection;
