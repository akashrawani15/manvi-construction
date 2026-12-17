export default function BrandLogo({ dark = false }) {
  return (
    <a className={dark ? "brand footer-logo" : "brand"} href="#home">
      <img
        className="brand-logo-full"
        src={dark ? "/logo/manvi-full-dark.png" : "/logo/manvi-full.png"}
        alt="Manvi Construction — Map, Interior, Exterior"
      />
    </a>
  );
}
