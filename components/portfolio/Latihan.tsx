
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  ClipboardList,
  Palette,
  Workflow,
  Code2,
  Server,
  Database,
  Cable,
  ShieldCheck,
  CheckCircle2,
  Rocket,
  Activity,
} from "lucide-react";

const nodes = [
  { id: "client", label: "Client", sub: "Project Owner", icon: UserRound, x: 75, y: 370, color: "#a78bfa" },
  { id: "requirements", label: "Requirements", sub: "Analysis & Planning", icon: ClipboardList, x: 285, y: 370, color: "#f472b6" },
  { id: "design", label: "UI/UX Design", sub: "Wireframe & Prototype", icon: Palette, x: 530, y: 205, color: "#ec4899" },
  { id: "architecture", label: "Architecture", sub: "System Design", icon: Workflow, x: 530, y: 535, color: "#c084fc" },
  { id: "frontend", label: "Frontend", sub: "Interface Development", icon: Code2, x: 790, y: 205, color: "#60a5fa" },
  { id: "backend", label: "Backend", sub: "Server & Business Logic", icon: Server, x: 790, y: 535, color: "#34d399" },
  { id: "database", label: "Database", sub: "Storage & Management", icon: Database, x: 1030, y: 535, color: "#fbbf24" },
  { id: "integration", label: "Integration", sub: "API & Connection", icon: Cable, x: 1080, y: 370, color: "#22d3ee" },
  { id: "testing", label: "QA & Testing", sub: "Quality Assurance", icon: ShieldCheck, x: 1300, y: 370, color: "#fb923c" },
  { id: "approval", label: "UAT & Approval", sub: "Client Validation", icon: CheckCircle2, x: 1510, y: 370, color: "#a3e635" },
  { id: "deploy", label: "Deployment", sub: "Production Release", icon: Rocket, x: 1710, y: 370, color: "#a78bfa" },
  { id: "monitor", label: "Monitoring", sub: "Maintenance & Updates", icon: Activity, x: 1710, y: 590, color: "#38bdf8" },
];

const paths = [
  { id: "client-requirements", d: "M 75 370 H 285" },

  { id: "requirements-design", d: "M 285 370 H 385 Q 415 370 415 340 V 235 Q 415 205 445 205 H 530" },
  { id: "requirements-architecture", d: "M 285 370 H 385 Q 415 370 415 400 V 505 Q 415 535 445 535 H 530" },

  { id: "design-frontend", d: "M 530 205 H 790" },
  { id: "architecture-backend", d: "M 530 535 H 790" },

  { id: "backend-database", d: "M 790 535 H 1030" },

  { id: "frontend-integration", d: "M 790 205 H 930 Q 960 205 960 235 V 340 Q 960 370 990 370 H 1080" },
  { id: "backend-integration", d: "M 1030 535 H 1050 Q 1080 535 1080 505 V 400 Q 1080 370 1080 370" },

  { id: "integration-testing", d: "M 1080 370 H 1300" },

  { id: "testing-frontend", d: "M 1300 370 H 1340 V 105 H 790 V 205" },
  { id: "testing-backend", d: "M 1300 370 H 1340 V 655 H 790 V 535" },

  { id: "testing-approval", d: "M 1300 370 H 1510" },
  { id: "approval-client", d: "M 1510 370 H 1570 V 290 H 75 V 370" },
  { id: "approval-deploy", d: "M 1510 370 H 1710" },
  { id: "deploy-monitor", d: "M 1710 370 V 590" },
  { id: "monitor-requirements", d: "M 1710 590 H 1760 V 720 H 25 V 370 H 285" },
];

const workflow = [
  {
    active: ["client", "requirements"],
    routes: ["client-requirements"],
  },
  {
    active: ["requirements"],
    routes: ["client-requirements"],
  },
  {
    active: ["requirements", "design", "architecture"],
    routes: ["requirements-design", "requirements-architecture"],
  },
  {
    active: ["design", "architecture"],
    routes: ["requirements-design", "requirements-architecture"],
  },
  {
    active: ["design", "architecture", "frontend", "backend"],
    routes: ["design-frontend", "architecture-backend"],
  },
  {
    active: ["frontend"],
    routes: ["design-frontend"],
  },
  {
    active: ["backend", "database"],
    routes: ["architecture-backend", "backend-database"],
  },
  {
    active: ["backend", "database"],
    routes: ["backend-database"],
  },
  {
    active: ["frontend", "backend", "database", "integration"],
    routes: ["frontend-integration", "backend-integration", "backend-database"],
  },
  {
    active: ["frontend", "backend", "integration"],
    routes: ["frontend-integration", "backend-integration"],
  },
  {
    active: ["integration", "testing"],
    routes: ["integration-testing"],
  },
  {
    active: ["testing", "frontend", "backend"],
    routes: ["testing-frontend", "testing-backend"],
  },
  {
    active: ["testing", "frontend", "backend"],
    routes: ["testing-frontend", "testing-backend"],
  },
  {
    active: ["frontend", "backend", "database", "integration"],
    routes: ["design-frontend", "architecture-backend", "backend-database", "frontend-integration", "backend-integration"],
  },
  {
    active: ["integration", "testing"],
    routes: ["integration-testing"],
  },
  {
    active: ["testing", "approval"],
    routes: ["testing-approval"],
  },
  {
    active: ["client", "approval"],
    routes: ["testing-approval", "approval-client"],
  },
  {
    active: ["client", "requirements", "approval"],
    routes: ["approval-client", "client-requirements"],
  },
  {
    active: ["approval", "deploy"],
    routes: ["approval-deploy"],
  },
  {
    active: ["deploy"],
    routes: ["approval-deploy"],
  },
  {
    active: ["deploy", "monitor"],
    routes: ["deploy-monitor"],
  },
  {
    active: ["monitor"],
    routes: ["deploy-monitor"],
  },
  {
    active: ["monitor", "requirements"],
    routes: ["monitor-requirements"],
  },
];

function WorkflowNode({
  item,
  active,
}: {
  item: (typeof nodes)[number];
  active: boolean;
}) {
  const Icon = item.icon;

  return (
    <motion.div
      className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
      style={{
        left: `${(item.x / 1800) * 100}%`,
        top: `${(item.y / 760) * 100}%`,
      }}
      animate={{
        opacity: active ? 1 : 0.3,
        y: active ? -3 : 0,
      }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
    >
      <motion.div
        className="relative flex h-12 w-12 items-center justify-center rounded-2xl sm:h-14 sm:w-14"
        style={{
          background: "transparent",
          border: "none",
          outline: "none",
          boxShadow: "none",
          filter: "none",
          color: item.color,
        }}
        animate={{
          scale: active ? [1, 1.06, 1] : 1,
        }}
        transition={{
          duration: 1.1,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <Icon size={23} strokeWidth={1.7} />
      </motion.div>

      <div className="flex flex-col items-center gap-0.5">
        <motion.span
          animate={{
            color: active ? "#ffffff" : "rgba(255,255,255,0.4)",
          }}
          transition={{ duration: 0.2 }}
          className="whitespace-nowrap text-[10px] font-semibold tracking-wide sm:text-xs"
        >
          {item.label}
        </motion.span>

        <span className="whitespace-nowrap text-[8px] text-white/35 sm:text-[10px]">
          {item.sub}
        </span>
      </div>
    </motion.div>
  );
}

function WorkflowConnections({
  activeRoutes,
  step,
}: {
  activeRoutes: string[];
  step: number;
}) {
  return (
    <svg
      viewBox="0 0 1800 760"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full overflow-visible"
      fill="none"
    >
      <defs>
        <filter
          id="workflowGlow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <linearGradient id="workflowGradient">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#a5f3fc" />
        </linearGradient>
      </defs>

      {paths.map((path) => {
        const active = activeRoutes.includes(path.id);

        return (
          <g key={path.id}>
            <path
              d={path.d}
              stroke="rgba(148,163,184,0.17)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <AnimatePresence>
              {active && (
                <>
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.28 }}
                    exit={{ opacity: 0, pathLength: 0 }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                    d={path.d}
                    stroke="#22d3ee"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#workflowGlow)"
                  />

                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                    d={path.d}
                    stroke="url(#workflowGradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {[0, 0.38, 0.72].map((delay, index) => (
                    <circle
                      key={`${step}-${path.id}-${index}`}
                      r={index === 0 ? 3.5 : 2.5}
                      fill="#ffffff"
                      stroke="#67e8f9"
                      strokeWidth="1.2"
                      filter="url(#workflowGlow)"
                    >
                      <animateMotion
                        path={path.d}
                        dur="0.9s"
                        begin={`${delay}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  ))}
                </>
              )}
            </AnimatePresence>
          </g>
        );
      })}
    </svg>
  );
}

export default function AIWorkflow() {
  const [step, setStep] = useState(0);

  const current = workflow[step];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % workflow.length);
    }, 650);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full overflow-x-auto overscroll-x-contain">
      <div className="relative mx-auto aspect-[1800/760] min-w-[1050px] w-full max-w-[1500px] overflow-visible">
        <WorkflowConnections
          activeRoutes={current.routes}
          step={step}
        />

        {nodes.map((item) => (
          <WorkflowNode
            key={item.id}
            item={item}
            active={current.active.includes(item.id)}
          />
        ))}
      </div>
    </div>
  );
}
