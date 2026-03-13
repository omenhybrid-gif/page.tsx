
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  ClipboardList,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { ComponentType, FormEvent, HTMLAttributes, ButtonHTMLAttributes } from "react";

function Button({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}

function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-white/10 bg-white/5 text-white shadow ${className}`}
      {...props}
    />
  );
}

function CardContent({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props} />;
}

export default function HybridHospitalityWebsite() {
  return (
    <div style={{padding:40,fontFamily:"Arial"}}>
      <h1>Hybrid Hospitality Website</h1>
      <p>This ZIP contains your website code.</p>
      <p>Paste the full component code into this file inside a Next.js project.</p>
    </div>
  );
}
