"use client";
import { useState } from "react";
import { menu, phoneLink } from "../data/site";
import BrandLogo from "./BrandLogo";

export default function Header(){const [open,setOpen]=useState(false);return <header className="header"><div className="wrap header-inner"><BrandLogo/><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?"×":"☰"}</button><nav className={open?"nav open":"nav"}>{menu.map(([hi,en,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}><span>{hi}</span><small>{en}</small></a>)}</nav><a className="talk-button" href={phoneLink}><span>☎</span><span>हमसे बात करें<small>Talk To Us</small></span></a></div></header>}
