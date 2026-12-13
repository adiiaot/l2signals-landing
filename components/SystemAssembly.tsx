"use client"

import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

const LAYERS = [
  { title: 'Problem', detail: 'Start with the real need and its constraints.' },
  { title: 'Rules', detail: 'Make the logic explicit and testable.' },
  { title: 'Interface', detail: 'Put the system within reach of its users.' },
  { title: 'Working system', detail: 'Build it, verify it, and keep it useful.' },
]
const OFFSET_CLASSES = ['lg:ml-0', 'lg:ml-2', 'lg:ml-4', 'lg:ml-6']

const stackVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const layerVariants = (index: number): Variants => ({
  hidden: {
    opacity: 0,
    x: index % 2 === 0 ? -22 : 22,
    y: 16,
    rotateX: index % 2 === 0 ? 5 : -5,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.52, ease: EASE },
  },
})

/**
 * A compact visual of the business's build process. Layers assemble once when
 * the proof-of-work section enters view; the ordered list remains readable on
 * small screens and when reduced motion is requested.
 */
export default function SystemAssembly() {
  const reduce = useReducedMotion()

  const layers = LAYERS.map((layer, index) => {
    const className = `relative flex items-center gap-3 rounded-xl border px-3 py-2.5 ${OFFSET_CLASSES[index]}`
    const style = {
      background: index === LAYERS.length - 1
        ? 'linear-gradient(135deg, rgb(var(--surface-raised-rgb)), rgb(var(--accent-gold-rgb) / 0.08))'
        : 'rgb(var(--surface-overlay-rgb))',
      borderColor: index === LAYERS.length - 1
        ? 'rgb(var(--accent-gold-rgb) / 0.32)'
        : 'var(--glass-border)',
      boxShadow: index === LAYERS.length - 1 ? '0 8px 24px rgb(var(--accent-gold-rgb) / 0.08)' : undefined,
    } as const

    const content = (
      <>
        <span
          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg font-mono text-[9px]"
          style={{ background: 'rgb(var(--accent-gold-rgb) / 0.1)', color: 'var(--accent-gold)' }}
          aria-hidden="true"
        >
          0{index + 1}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-semibold leading-tight">{layer.title}</span>
          <span className="mt-0.5 block text-[10px] leading-relaxed text-text-muted">{layer.detail}</span>
        </span>
        {index < LAYERS.length - 1 && (
          <span className="shrink-0 text-[9px] text-text-muted" aria-hidden="true">+</span>
        )}
      </>
    )

    return reduce ? (
      <li key={layer.title} className={className} style={style}>{content}</li>
    ) : (
      <motion.li
        key={layer.title}
        className={className}
        style={{ ...style, transformOrigin: 'center bottom' }}
        variants={layerVariants(index)}
      >
        {content}
      </motion.li>
    )
  })

  return (
    <figure
      className="rounded-2xl border p-3 sm:p-4"
      style={{ background: 'rgb(var(--surface-raised-rgb) / 0.52)', borderColor: 'var(--glass-border)' }}
      aria-labelledby="system-assembly-title"
    >
      <figcaption className="mb-3 flex items-center justify-between gap-2">
        <span id="system-assembly-title" className="text-[10px] font-semibold tracking-[0.12em] uppercase text-text-muted">
          How a system comes together
        </span>
        <span className="font-mono text-[9px] text-accent-gold">BUILD SEQUENCE</span>
      </figcaption>

      {reduce ? (
        <ol className="space-y-2">{layers}</ol>
      ) : (
        <motion.ol
          className="space-y-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={stackVariants}
          aria-label="Problem, rules, interface, working system"
        >
          {layers}
        </motion.ol>
      )}
    </figure>
  )
}
