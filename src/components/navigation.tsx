"use client";

import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { CloseIcon, GithubIcon, MenuIcon } from "@/components/icons";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Technologies", href: "/#technologies" },
  { label: "Contribute", href: "/#contribute" },
];

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>;
}

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return <header className="site-header">
    <div className="shell nav-inner">
      <Link href="/" className="brand" aria-label="AKS home"><BrandMark /><span>AKS<span className="brand-slash">/</span>LAB</span></Link>
      <nav className="nav-links" aria-label="Primary navigation">
        {navigation.map((item) => <Link key={item.label} href={item.href}>{item.label}</Link>)}
      </nav>
      <a className="github-link" href="https://github.com/aks1727" target="_blank" rel="noreferrer"><GithubIcon /><span>GitHub</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <CloseIcon /> : <MenuIcon />}</button>
    </div>
    <AnimatePresence>
      {open && <motion.div className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.24 }}>
        <nav className="shell" aria-label="Mobile navigation">{navigation.map((item) => <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}<span>↗</span></Link>)}<a href="https://github.com/aks1727" target="_blank" rel="noreferrer"><span>GitHub</span><GithubIcon /></a></nav>
      </motion.div>}
    </AnimatePresence>
  </header>;
}
