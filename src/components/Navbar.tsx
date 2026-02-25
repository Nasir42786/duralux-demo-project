import logo from "../assets/logo-2.png";
import right from "../assets/right.svg";
import sunrise from "../assets/sunrise.svg";
import { menuItems } from "../data/navbarData";

const Navbar = () => {
  return (
    <nav className="fixed top-0 bottom-0 z-50 bg-white w-72 transition-all duration-300 ease-in-out block">
      <div>
        <div className="relative z-10 overflow-hidden flex items-center py-4 px-8 h-20 bg-white border-r border-b border-gray-200">
          <a
            href="/"
            aria-label="home"
            className="text-slate-800 no-underline font-semibold transition-all duration-300 ease-in-out cursor-pointer"
          >
            <img src={logo} alt="logo" />
          </a>
        </div>
        <div className="relative pr-0 h-[calc(100vh-80px)] border-r border-gray-200 py-2 overflow-y-auto">
          <ul className="list-none pl-10 m-0 block">
            <li className="text-[10px] font-bold text-[#7587a7] uppercase pt-4 pr-5 pb-2 pl-0 tracking-widest inline-block mb-0">
              Navigation
            </li>
            {menuItems.map((item, index) => (
              <li key={index} className="list-none list-item pl-0 mb-0">
                <a
                  href=""
                  className="block m-1.5 rounded px-4 py-2 text-[13px] font-semibold leading-[1.2]  no-underline cursor-pointer text-[#283c50] hover:text-[#001327] hover:bg-[#eaebef] active:text-[#001327] active:bg-[#eaebef] transition-all duration-300 ease-in-out "
                >
                  <span className="inline-block mr-3 align-middle">
                    <img src={item.icon} alt="" className="w-4.5 h-4.5" />
                  </span>
                  <span className="font-inter">{item.label}</span>
                  <span className="float-right transition-all duration-200 ease-in-out">
                    <img src={right} alt="" className="w-4 h-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="m-5 mb-6 text-[#283c50] bg-gray-100 border border-[rgba(0,0,0,0.175)] rounded-lg shadow-sm text-center flex flex-col min-w-0 wrap-break-word transition-all duration-300 ease-in-out ">
            <div className="flex-1 p-6">
              <i className="flex justify-center">
                <img src={sunrise} alt="sunrise" />
              </i>
              <h6 className="block mt-6 mb-2 text-[#283c50] text-[15px] font-extrabold leading-[1.2]  ">
                Downloading Center
              </h6>
              <p className="text-[#283c50] text-[11px] my-4">
                Duralux is a production ready CRM to get started up and running
                easily.
              </p>
              <a
                href=""
                className="flex items-center justify-center w-full px-4 py-3 text-[10px] font-bold uppercase tracking-[0.5px] rounded border border-[#3454d1] text-white bg-[#3454d1] transition-all duration-300 ease-in-out text-center no-underline align-middle cursor-pointer select-none"
              >
                Download Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
