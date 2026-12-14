import { MdAutoAwesome } from "react-icons/md";
import { FaBrain, FaBalanceScale, FaBolt, FaLightbulb } from "react-icons/fa";
import brainBattleAbout from "../../assets/brainBattleAbout.png";
function HeroSection() {
  const list = [
    {
      icon: (
        <FaBrain className="h-20 w-20 rounded-full bg-violet-50 p-3 text-violet-600" />
      ),
      title: "Multiple",
      name: "AI Models",
      description: "Explore different perspectives",
    },
    {
      icon: (
        <FaBalanceScale className="h-20 w-20 rounded-full bg-blue-50 p-3 text-blue-600" />
      ),
      title: "Side by Side",
      name: "Easy Comparison",
      description: "Compare answers in one place",
    },
    {
      icon: (
        <FaBolt className="h-20 w-20 rounded-full bg-amber-50 p-3 text-amber-600" />
      ),
      title: "One Prompt",
      name: "Multiple Answers",
      description: "Ask once and save time",
    },
    {
      icon: (
        <FaLightbulb className="h-20 w-20 rounded-full bg-green-50 p-3 text-green-600" />
      ),
      title: "Better",
      name: "Decisions",
      description: "Choose the answer that works for you",
    },
  ];

  return (
    <div>
      <div className="items-center px-5 text-slate-600 md:grid md:grid-cols-[1.3fr_0.9fr] md:px-10">
        <div className="space-y-5">
          <p className="flex w-fit items-center gap-3 rounded-xl bg-violet-50 p-2 font-bold text-violet-600">
            <MdAutoAwesome />
            About BrainBattleAI
          </p>

          <h1 className="text-6xl font-bold md:text-7xl">
            Better answers <br />
            start with <br />
            <span className="text-violet-600">comparison.</span>
          </h1>

          <div className="space-y-3">
            <p>
              BrainBattleAI was created with a simple mission: to make it easier
              to explore and compare answers from different AI models.
            </p>

            <p>
              Whether you&apos;re learning something new, solving a problem, or
              working on your next big idea, BrainBattleAI helps you ask once,
              compare different perspectives, and choose the answer that works
              best for you.
            </p>
          </div>
        </div>

        <div className="md:h-150 md:w-150">
          <img
            className="h-full w-full object-contain"
            src={brainBattleAbout}
            alt="Comparing answers from different AI models"
          />
        </div>
      </div>

      <div className="grid gap-5 p-5 text-slate-600 md:grid-cols-4">
        {list.map((item) => (
          <div
            key={item.name}
            className="grid grid-cols-2 items-center rounded-xl border border-slate-200 p-5"
          >
            <span>{item.icon}</span>

            <div>
              <p className="text-3xl font-bold">{item.title}</p>
              <p className="font-bold">{item.name}</p>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HeroSection;
