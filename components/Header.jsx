import Link from "next/link";
import { Button } from "./ui/button";
import Nav from "./Nav";
import MobileNavs from "./MobileNav";
import ThemeSwitcher from "./ThemeSwitcher";

const Header = () => {
  return (
    <header className="relative z-50 px-6 xl:px-0 py-8 xl:py-12 text-white">
      <div className="container mx-auto flex justify-between items-center">
        {/* logo */}
        <Link href="/">
          <h1 className="text-3xl xl:text-4xl font-semibold">
            Ke<span className="text-accent">ll</span>y🧑🏾‍💻
          </h1>
        </Link>

        {/* Desktop Nav, Theme & Hire Me Button*/}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <ThemeSwitcher />
          <Link href="/contact">
            <Button>Hire me</Button>
          </Link>
        </div>

        {/* Mobile Theme & Nav */}
        <div className="xl:hidden flex items-center gap-4">
          <ThemeSwitcher />
          <MobileNavs />
        </div>
      </div>
    </header>
  );
};

export default Header;
