import { Link } from "react-router";
import { FaBrain } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="p-5 mt-10 border-t border-violet-100 bg-white text-slate-700">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              to="/"
              className="flex w-fit items-center gap-2 text-2xl font-bold text-slate-900"
            >
              <FaBrain className="text-3xl text-violet-600" />
              BrainBattle AI
            </Link>

            <p className="mt-2 text-sm text-slate-500">
              One prompt. Multiple perspectives.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-6 font-medium">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-violet-600"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-violet-600"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/compare"
                  className="transition-colors hover:text-violet-600"
                >
                  Compare
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-violet-100 pt-6">
          <p className="text-sm text-slate-500">
            © {currentYear} BrainBattle AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
