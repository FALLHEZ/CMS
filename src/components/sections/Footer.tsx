export default function Footer() {
  return (
    <footer
      className="px-16 py-20 flex justify-between items-end"
      style={{ background: "#e8eaed", borderTop: "0.5px solid #d0d4d8" }}
    >
      <div>
        <h2 className="font-black text-2xl tracking-[6px] uppercase mb-3"
          style={{ color: "#111" }}>CMS</h2>
        <p className="text-sm tracking-widest uppercase"
          style={{ color: "#999" }}>Car Management System</p>
      </div>

      <div className="flex gap-12 text-sm tracking-widest uppercase"
        style={{ color: "#888" }}>
        <a href="#" className="hover:text-teal-600 transition-colors">Features</a>
        <a href="#" className="hover:text-teal-600 transition-colors">Dashboard</a>
        <a href="#" className="hover:text-teal-600 transition-colors">About</a>
      </div>

      <div>
        <p className="text-sm tracking-widest uppercase text-right"
          style={{ color: "#1D9E75" }}>Built for excellence.</p>
        <p className="text-xs mt-2 text-right"
          style={{ color: "#bbb" }}>© 2025 CMS</p>
      </div>
    </footer>
  );
}