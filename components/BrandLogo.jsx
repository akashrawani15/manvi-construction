import Link from "next/link";

export default function BrandLogo({ dark = false }) {
  return (
    <Link className={dark ? "brand footer-logo" : "brand"} href="/#home">
      <img
        className="brand-logo-full"
        src={dark ? "/logo/manvi-full-dark.png" : "/logo/manvi-full.png"}
        alt="Manvi Construction — Map, Interior, Exterior"
      />
      <span>
        <strong>MANVI</strong>
        <b>CONSTRUCTION</b>
        <small>MAP • INTERIOR • EXTERIOR</small>
      </span>
    </Link>
  );
}
