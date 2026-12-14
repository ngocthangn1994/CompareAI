import { FaPagelines } from "react-icons/fa";
import { IoDiamond } from "react-icons/io5";
import { MdOutlineSecurity } from "react-icons/md";
import { FaRegLightbulb } from "react-icons/fa";
import { FaRegFaceSmileBeam } from "react-icons/fa6";
import { FaHandshake } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { SiSkillshare } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { BsTypescript } from "react-icons/bs";
import { FaNodeJs } from "react-icons/fa";
import { SiExpressdotcom } from "react-icons/si";
import { BiLogoTailwindCss } from "react-icons/bi";

import aboutAvatar from "../../assets/about_avatar.png";

function Information() {
  const coreValues = [
    {
      icon: (
        <MdOutlineSecurity className="h-15 w-15 rounded-full bg-blue-100 p-3 text-blue-600" />
      ),
      name: "Privacy",
      description:
        "We aim to give users a thoughtful and transparent experience when working with AI.",
    },
    {
      icon: (
        <FaRegLightbulb className="h-15 w-15 rounded-full bg-green-100 p-3 text-green-600" />
      ),
      name: "Innovation",
      description:
        "We explore new ways to make AI models easier to access and compare.",
    },
    {
      icon: (
        <FaRegFaceSmileBeam className="h-15 w-15 rounded-full bg-orange-100 p-3 text-orange-600" />
      ),
      name: "Simplicity",
      description:
        "We make it easy to ask one question and explore answers from multiple AI models.",
    },
    {
      icon: (
        <FaHandshake className="h-15 w-15 rounded-full bg-purple-100 p-3 text-purple-600" />
      ),
      name: "Empowerment",
      description:
        "We help people compare different perspectives and choose the answers that work best for them.",
    },
  ];

  const technologyList = [
    {
      icon: <FaReact className="h-10 w-10 text-blue-500" />,
      name: "React",
    },
    {
      icon: <BsTypescript className="h-10 w-10 text-blue-500" />,
      name: "TypeScript",
    },
    {
      icon: <FaNodeJs className="h-10 w-10 text-green-500" />,
      name: "Node.js",
    },
    {
      icon: <SiExpressdotcom className="h-10 w-10 text-slate-900" />,
      name: "Express",
    },
    {
      icon: <BiLogoTailwindCss className="h-10 w-10 text-purple-600" />,
      name: "Tailwind CSS",
    },
  ];

  return (
    <section className="mt-10 p-10 text-slate-600">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-4">
        <div className="space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-1">
              <FaPagelines className="h-8 w-8 text-violet-600" />
              <p className="text-2xl font-bold">Our Mission</p>
            </div>

            <p>
              To make AI more useful and accessible by helping people compare
              responses from multiple AI models in one place.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-1">
              <FaPagelines className="h-8 w-8 text-violet-600" />
              <p className="text-2xl font-bold">Our Vision</p>
            </div>

            <p>
              A world where everyone can explore different AI perspectives, find
              helpful answers, and make more informed decisions.
            </p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1">
            <IoDiamond className="h-8 w-8 text-violet-600" />
            <p className="text-2xl font-bold">Our Core Values</p>
          </div>

          <div className="mt-5 space-y-5">
            {coreValues.map((item) => (
              <div key={item.name} className="flex items-center gap-5">
                {item.icon}

                <div>
                  <p className="font-bold">{item.name}</p>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:items-center">
          <div className="flex items-center gap-3">
            <FaPeopleGroup className="h-8 w-8 text-violet-600" />
            <p className="text-2xl font-bold">Meet the Team</p>
          </div>

          <div>
            <img src={aboutAvatar} alt="BrainBattleAI developer" />
          </div>

          <div className="text-center">
            <p className="font-bold">Nguyen Ngoc</p>
            <p>Full-Stack Software Engineer</p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3">
            <SiSkillshare className="h-8 w-8 text-violet-600" />
            <p className="text-2xl font-bold">Built With Modern Technology</p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-10">
            {technologyList.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 px-2 py-2 shadow-sm"
              >
                {item.icon}
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Information;
