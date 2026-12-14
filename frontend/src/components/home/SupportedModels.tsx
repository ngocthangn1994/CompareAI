import { motion } from "motion/react";

import { RiDeepseekFill } from "react-icons/ri";
import { FaGoogle } from "react-icons/fa";
import { BsClaude } from "react-icons/bs";
import { AiFillOpenAI } from "react-icons/ai";

const SupportedModel = () => {
  const supportedModels = [
    {
      icon: <AiFillOpenAI />,
      name: "OpenAI",
    },
    {
      icon: <RiDeepseekFill className="text-blue-600" />,
      name: "DeepSeek",
    },
    {
      icon: <BsClaude className="text-orange-600" />,
      name: "Anthropic",
    },
    {
      icon: <FaGoogle className="text-red-600" />,
      name: "Google",
    },
  ];

  return (
    <div className="grid bg-violet-50 px-10 py-5 shadow-sm md:grid-cols-[0.4fr_0.6fr] md:items-center md:text-2xl">
      <p className="mb-3 font-semibold md:mb-0">
        Your favorite models. One workspace.
      </p>

      <div className="flex min-w-0 overflow-hidden">
        <motion.div
          className="flex min-w-full justify-around gap-10 pr-10 shrink-0 items-center"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {supportedModels.map((model) => (
            <div
              key={model.name}
              className="flex items-center gap-2 whitespace-nowrap text-xl md:text-2xl"
            >
              <span className="md:text-4xl" aria-hidden="true">
                {model.icon}
              </span>
              <p className="font-semibold">{model.name}</p>
            </div>
          ))}
        </motion.div>
        <motion.div
          className="flex min-w-full justify-around gap-10 pr-10 shrink-0 items-center"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {supportedModels.map((model) => (
            <div
              key={model.name}
              className="flex items-center gap-2 whitespace-nowrap text-xl md:text-2xl"
            >
              <span className="md:text-4xl" aria-hidden="true">
                {model.icon}
              </span>
              <p className="font-semibold">{model.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default SupportedModel;
