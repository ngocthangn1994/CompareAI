import logo from "../../assets/logo_brainbattleai.png";
import { NavLink } from "react-router";
const Navbar = () => {
  const menu = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About Us",
      path: "/about",
    },
  ];
  return (
    <>
      <nav>
        <div className="flex justify-between items-center">
          <NavLink to="/">
            <img
              className="w-50 h-auto object-contain"
              src={logo}
              alt="Brainbattle AI logo"
            />
          </NavLink>

          <div className="hidden md:grid grid-cols-3 gap-5 ">
            {menu.map((item) => (
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "text-violet-600 font-semibold" : "text-slate-600"
                }
              >
                <p>{item.name}</p>
              </NavLink>
            ))}
          </div>
          <div className="flex gap-5"></div>
        </div>
      </nav>
    </>
  );
};
export default Navbar;
