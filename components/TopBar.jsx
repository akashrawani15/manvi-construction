import { address, phone, phoneLink } from "../data/site";
export default function TopBar(){return <div className="topbar"><div className="wrap topbar-inner"><span>✦ Jharkhand&apos;s Trusted Construction Partner <i>✦</i> झारखंड का अपना निर्माण साथी</span><span className="top-contact"><a href={phoneLink}>☎ {phone}</a><b></b><span>⌖ {address}</span></span></div></div>}
