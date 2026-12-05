export const toolsLinks = [
  { label: 'ROI Calculator', href: '/tools/print-cost' },
  { label: "User's Voice Data Engine", href: '/tools/uv-data-engine' },
]

export const navigationGroups = [
  {
    label: 'LabNotes',
    href: '/blog',
    links: [
      { label: "Lemon's", href: '/blog' },
      { label: "ProMax's", href: '/promax' },
    ],
  },
  {
    label: 'Work',
    href: '/about#work',
    links: [
      { label: 'iNew3D', href: 'https://inew3d.usersvoice.lemon.wang' },
      { label: 'FDM Multicolor', href: 'https://fdm-multicolor.usersvoice.lemon.wang' },
      { label: 'Resin Insight', href: 'https://resin-insight.usersvoice.lemon.wang' },
    ],
  },
  { label: 'Tools', href: '/tools', links: toolsLinks },
]
