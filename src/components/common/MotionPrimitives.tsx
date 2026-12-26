'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import React from 'react';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BlurRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  blur?: number;
  className?: string;
  immediate?: boolean;
}

export function BlurReveal({
  children,
  delay = 0,
  y = 10,
  blur = 3,
  className,
  immediate = false,
}: BlurRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  const initial = prefersReducedMotion
    ? { opacity: 0 }
    : blur > 0
      ? { opacity: 0, y, filter: `blur(${blur}px)` }
      : { opacity: 0, y };

  const visible = prefersReducedMotion
    ? { opacity: 1 }
    : blur > 0
      ? { opacity: 1, y: 0, filter: 'blur(0px)' }
      : { opacity: 1, y: 0 };

  const transition = prefersReducedMotion
    ? { duration: 0.15, delay: 0 }
    : { duration: 0.32, delay, ease: EDITORIAL_EASE };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={visible}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, amount: 'some' }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export function StaggerGrid({
  children,
  className,
  staggerDelay = 0.04,
  delayChildren = 0.02,
  immediate = false,
}: StaggerGridProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: prefersReducedMotion ? 0 : delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({
  children,
  className,
  y = 8,
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const itemVariants: Variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.15 } },
      }
    : {
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.28, ease: EDITORIAL_EASE },
        },
      };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
