export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-extrabold">
          <span className="text-white">DEALS</span>{" "}
          <span className="text-yellow-400">ORIGIN</span>
        </div>

        <p className="text-sm text-white/55">
          © {new Date().getFullYear()} Deals Origin. All rights reserved.
        </p>

        <div className="text-sm text-white/70 flex gap-4">
          <a className="hover:text-white" href="#services">
            Services
          </a>
          <a className="hover:text-white" href="#work">
            Work
          </a>
          <a className="hover:text-white" href="#contact">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
