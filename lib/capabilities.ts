import type { LucideIcon } from 'lucide-react'
import {
  AppWindow,
  CloudCog,
  BrainCircuit,
  ServerCog,
  Network,
  Users,
} from 'lucide-react'

export type Capability = {
  id: string
  index: string
  title: string
  description: string
  outcomes: string[]
  featured?: boolean
  icon: LucideIcon
}

export const capabilities: Capability[] = [
  {
    id: 'application-engineering',
    index: '01',
    title: 'Application & Product Engineering',
    description:
      'Design and build secure, scalable web platforms, internal applications, and customer-facing digital products with strong usability, accessibility, and maintainability.',
    outcomes: [
      'Modern application delivery',
      'Enterprise user experiences',
      'Reusable product foundations',
      'Performance-focused implementation',
    ],
    icon: AppWindow,
  },
  {
    id: 'cloud-modernization',
    index: '02',
    title: 'Cloud & Platform Modernization',
    description:
      'Modernize infrastructure, deployment models, and platform foundations so teams can scale with greater reliability, visibility, and operational control.',
    outcomes: [
      'Cloud migration support',
      'Platform architecture',
      'Operational resilience',
      'Cost-aware modernization',
    ],
    featured: true,
    icon: CloudCog,
  },
  {
    id: 'ai-data-automation',
    index: '03',
    title: 'AI, Data & Automation',
    description:
      'Implement AI-enabled workflows, data-driven systems, and automation layers that reduce manual effort and improve decision-making across operations.',
    outcomes: [
      'AI workflow enablement',
      'Data pipeline readiness',
      'Internal automation tools',
      'Responsible AI implementation',
    ],
    icon: BrainCircuit,
  },
  {
    id: 'infrastructure-reliability',
    index: '04',
    title: 'Infrastructure, DevOps & Reliability',
    description:
      'Improve delivery confidence with deployment pipelines, environment strategy, monitoring, infrastructure automation, and reliability-focused engineering.',
    outcomes: [
      'Release reliability',
      'Environment consistency',
      'Observability readiness',
      'Infrastructure automation',
    ],
    icon: ServerCog,
  },
  {
    id: 'systems-integration',
    index: '05',
    title: 'Enterprise Systems Integration',
    description:
      'Connect applications, services, data, platforms, and business workflows without creating fragile dependencies or long-term operational risk.',
    outcomes: [
      'API and platform integration',
      'Workflow modernization',
      'Legacy system connectivity',
      'Cross-system data movement',
    ],
    icon: Network,
  },
  {
    id: 'technology-staffing',
    index: '06',
    title: 'Technology Staffing & Delivery Teams',
    description:
      'Support critical delivery needs with specialized technology professionals across engineering, cloud, infrastructure, AI, data, QA, and technical leadership.',
    outcomes: [
      'Contract talent',
      'Contract-to-hire',
      'Dedicated delivery teams',
      'Specialized senior roles',
    ],
    icon: Users,
  },
]
