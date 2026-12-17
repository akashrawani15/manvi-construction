export default function BrandLogo({ dark = false }) {
  return (
    <a className={dark ? "brand footer-logo" : "brand"} href="#home">
      <img
        className="brand-logo"
        src={dark ? "/logo/manvi-emblem-dark.png" : "/logo/manvi-emblem.png"}
        alt="Manvi Construction Logo"
      />
      <span>
        <strong>MANVI</strong>
        <b>CONSTRUCTION</b>
        <small>MAP • INTERIOR • EXTERIOR</small>
      </span>
    </a>
  );
}
