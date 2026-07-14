"use client";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
export function CountUp({ value, suffix = "+" }: { value: number; suffix?: string }) { const ref = useRef(null); const inView = useInView(ref, { once: true }); const count = useMotionValue(0); const rounded = useTransform(count, (latest) => Math.round(latest).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")); useEffect(() => { if (inView) animate(count, value, { duration: 1.8, ease: "easeOut" }); }, [count, inView, value]); return <span ref={ref}><motion.span suppressHydrationWarning>{rounded}</motion.span>{suffix}</span>; }
