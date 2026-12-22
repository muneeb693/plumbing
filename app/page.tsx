"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight, BadgeDollarSign, Clock3, Droplets, Heater, House, MapPin,
  Menu, Phone, ShieldCheck, Siren, Wrench, X, Zap, Waves, Pipette,
} from "lucide-react";

const number = "(209) 622-7601";
const tel = "tel:+12096227601";
const links = [["home","Home"],["services","Services"],["why","Why Choose Us"],["about","About Us"],["contact","Contact"]];
const services = [
  [Siren, "Emergency Plumbing", "Get help day or night with burst pipes, overflowing toilets and urgent leaks."],
  [Waves, "Drain Cleaning", "Clear stubborn clogs and get kitchen, shower and bathroom drains flowing again."],
  [Droplets, "Leak Repairs", "Find the source of drips and hidden leaks to help prevent water damage."],
  [Heater, "Water Heater Services", "Restore hot water with troubleshooting, repairs and water heater replacement."],
  [Pipette, "Pipe Repair", "Repair or replace cracked, corroded or leaking sections of pipe."],
  [Wrench, "General Plumbing", "Get help with everyday repairs and new faucets, toilets and fixtures."],
] as const;
const benefits = [
  [Clock3,"24/7 Availability"], [Zap,"Fast Response"], [BadgeDollarSign,"Affordable Pricing"],
  [House,"Local Stockton Service"], [ShieldCheck,"Trusted Professional Work"],
] as const;

function Logo() {
  return <a className="logo" href="#home" aria-label="Real Deal Plumbing home">
    <svg viewBox="0 0 54 64" aria-hidden="true">
      <path fill="currentColor" d="M27 0C21 11 2 26 2 39a25 25 0 1 0 50 0C52 26 34 11 27 0Z"/>
      <path fill="#ff711c" d="M28 7C41 23 49 29 49 40a22 22 0 0 1-27 21C54 52 42 30 28 7Z"/>
      <Wrench x="6" y="20" width="34" height="34" stroke="#fff" fill="#fff" strokeWidth="1.2"/>
    </svg>
    <span>REAL DEAL<small>PLUMBING</small></span>
  </a>;
}

function Actions() {
  return <div className="actions flex flex-wrap gap-4">
    <a href={tel} className="btn"><Phone size={20} fill="currentColor"/>Call Now</a>
    <a href="#estimate" className="btn outlineBtn">Get Free Estimate <ArrowRight size={20}/></a>
  </div>;
}

export default function Home() {
  const [open,setOpen] = useState(false);
  const [service,setService] = useState("");
  const [preview,setPreview] = useState(false);
  useEffect(()=>{
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) if(entry.isIntersecting) {
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
    const call = new IntersectionObserver(([entry])=>{
      document.body.classList.toggle("past-call",entry.boundingClientRect.bottom < 0);
    });
    call.observe(document.querySelector(".hero .actions")!);
    return ()=>{observer.disconnect();call.disconnect()};
  },[]);
  const nav = links.map(([id,label])=><a key={id} href={"#"+id} onClick={()=>setOpen(false)}>{label}</a>);
  return <>
    <header id="home" onKeyDown={event=>{if(event.key==="Escape") setOpen(false)}}>
      <div className="top"><div className="wrap flex justify-between">
        <span><MapPin/>Stockton, California</span>
        <span><Clock3/>24/7 Emergency Service</span>
      </div></div>
      <div className="wrap bar flex items-center justify-between">
        <Logo/>
        <nav id="navigation" className={open?"open":""}>{nav}</nav>
        <a href={tel} className="btn headerCall" aria-label={"Call Now "+number}><Phone size={19} fill="currentColor"/>{number}</a>
        <button aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </header>
    <main onClick={()=>setOpen(false)}>
      <section className="hero">
        <div className="photo"><Image src="/plumber.webp" alt="Plumber adjusting a kitchen sink drain fitting" fill preload unoptimized/></div>
        <div className="wrap relative">
          <div className="eyebrow">Stockton’s Local Plumber</div>
          <h1>Fast &amp; Reliable<br/>Plumbing Services<br/>in <em>Stockton, CA</em></h1>
          <p>24/7 emergency plumbing, drain cleaning, leak repairs, water heaters, and more.</p>
          <Actions/>
          <div className="trust flex">
            <span><Clock3/>24/7 Service</span><span><Zap/>Fast Response</span><span><ShieldCheck/>Honest Pricing</span>
          </div>
        </div>
      </section>
      <section id="services" className="wrap section">
        <div className="eyebrow centered">Our Services</div>
        <h2 className="text-center">Professional Plumbing Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(([Icon,title,description])=><article key={title} className="reveal">
            <div className="flex items-center gap-4"><span className="icon"><Icon size={30}/></span><h3>{title}</h3></div>
            <p>{description}</p>
            <a href="#estimate" onClick={()=>{setService(title);setPreview(false)}}>Request Service <ArrowRight size={17}/></a>
          </article>)}
        </div>
      </section>
      <section id="why" className="section text-center">
        <div className="wrap reveal">
          <div className="eyebrow centered">Why Choose Us</div>
          <h2>The Real Deal Difference</h2>
          <div className="benefits flex justify-center flex-wrap">
            {benefits.map(([Icon,label])=><div key={label}><Icon size={36}/>{label}</div>)}
          </div>
        </div>
      </section>
      <section id="about" className="wrap section split reveal">
        <Image width={960} height={640} unoptimized src="/heater.webp" alt="Adjusting the copper pipe connection on a water heater"/>
        <div><div className="eyebrow">About Us</div>
          <h2>Your Trusted Local Plumber in Stockton, California</h2>
          <p>Real Deal Plumbing proudly serves Stockton and surrounding areas with dependable residential plumbing services. We focus on quick response times, honest service, and quality workmanship.</p>
          <a className="btn" href={tel}><Phone size={18}/>Call Robert</a>
        </div>
      </section>
      <section id="contact" className="section">
        <div className="wrap split">
          <div><div className="eyebrow">Contact Us</div>
            <h2>Need a Plumber Today?</h2><p>Call now for fast and reliable service.</p>
            <a className="number" href={tel}>{number}</a><Actions/>
          </div>
          <form id="estimate" onChange={()=>setPreview(false)} onSubmit={event=>{event.preventDefault();setPreview(true)}}>
            <h3>Get a Free Estimate</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <label>Full Name<input required pattern=".*\S.*" autoComplete="name" placeholder="Your name"/></label>
              <label>Phone Number<input required type="tel" autoComplete="tel" placeholder="(209) 555-0123" onInput={event=>{
                const phone=event.currentTarget;
                phone.setCustomValidity(/^(\+?1[ .-]?)?(\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}$/.test(phone.value.trim())?"":"Enter a 10-digit US phone number.");
              }}/></label>
            </div>
            <label>Required Service<select required value={service} onChange={event=>setService(event.target.value)}>
              <option value="">Select a service</option>{services.map(([,title])=><option key={title}>{title}</option>)}
            </select></label>
            <label>Describe Your Plumbing Issue<textarea rows={3} required placeholder="What can we help with?" onInput={event=>event.currentTarget.setCustomValidity(event.currentTarget.value.trim()?"":"Please describe your issue.")}/></label>
            <button className="btn w-full">Request Free Estimate <ArrowRight size={18}/></button>
            <small role="status">{preview?"Details validated. Nothing was sent. Call Robert at ":"Preview only. This form does not send requests. Call "}<a href={tel}>{number}</a> for an estimate.</small>
          </form>
        </div>
      </section>
    </main>
    <footer><div className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-7"><Logo/><nav>{nav}</nav></div>
      <div className="details flex flex-wrap gap-6"><span>Stockton, California, USA</span><a href={tel}>{number}</a><span>24/7 Emergency Service</span></div>
      <small>© {new Date().getFullYear()} Real Deal Plumbing. All rights reserved.</small>
    </div></footer>
    <a href={tel} className="btn floating"><Phone size={18} fill="currentColor"/>Call Now</a>
  </>;
}
