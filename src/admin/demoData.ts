import type {
  ActivityRecord,
  AdminNavItem,
  AdminNotification,
  AdminRole,
  AdminUser,
  DashboardStat,
  Permission,
} from "./types";

const allPermissions: Permission[] = [
  "dashboard.view",
  "website.view",
  "website.manage",
  "enquiries.view",
  "enquiries.manage",
  "recruitment.view",
  "recruitment.manage",
  "cargo.view",
  "cargo.manage",
  "administrators.view",
  "administrators.manage",
  "audit.view",
  "settings.manage",
];

export const demoRoles: AdminRole[] = [
  {
    id: "super-admin",
    name: "Super Admin",
    description: "Full demonstration view across all administration areas.",
    permissions: allPermissions,
  },
  {
    id: "website-manager",
    name: "Website Manager",
    description: "Website content, FAQs and media responsibilities.",
    permissions: ["dashboard.view", "website.view", "website.manage"],
  },
  {
    id: "customer-support",
    name: "Customer Support",
    description: "Customer enquiries and quotation coordination.",
    permissions: ["dashboard.view", "enquiries.view", "enquiries.manage"],
  },
  {
    id: "hr-manager",
    name: "HR Manager",
    description: "Vacancy and application management.",
    permissions: ["dashboard.view", "recruitment.view", "recruitment.manage"],
  },
  {
    id: "operations-manager",
    name: "Operations Manager",
    description: "Cargo operations and tracking coordination.",
    permissions: ["dashboard.view", "cargo.view", "cargo.manage"],
  },
  {
    id: "auditor",
    name: "Auditor / Read-Only",
    description: "Authorised read-only oversight and audit information.",
    permissions: [
      "dashboard.view",
      "website.view",
      "enquiries.view",
      "recruitment.view",
      "cargo.view",
      "administrators.view",
      "audit.view",
    ],
  },
];

export const createDemoUser = (role = demoRoles[0]): AdminUser => ({
  id: "demo-admin-01",
  displayName: "Amina Kamau",
  email: "admin.demo@shipcoltd.com",
  initials: "AK",
  role,
});

export const demoStats: DashboardStat[] = [
  {
    id: "enquiries",
    label: "Customer enquiries",
    value: 24,
    context: "6 awaiting assignment",
    icon: "inbox",
    permission: "enquiries.view",
  },
  {
    id: "quotes",
    label: "Pending quote requests",
    value: 9,
    context: "3 updated today",
    icon: "document",
    permission: "enquiries.view",
  },
  {
    id: "vacancies",
    label: "Active job vacancies",
    value: 2,
    context: "Demonstration records",
    icon: "briefcase",
    permission: "recruitment.view",
  },
  {
    id: "applications",
    label: "New job applications",
    value: 17,
    context: "5 awaiting review",
    icon: "users",
    permission: "recruitment.view",
  },
  {
    id: "cargo",
    label: "Active tracking records",
    value: 31,
    context: "4 need attention",
    icon: "route",
    permission: "cargo.view",
  },
  {
    id: "content",
    label: "Content awaiting review",
    value: 5,
    context: "2 high priority",
    icon: "layers",
    permission: "website.view",
  },
];

export const demoNotifications: AdminNotification[] = [
  {
    id: "n1",
    category: "enquiry",
    title: "New customer enquiry",
    detail: "A new warehousing enquiry is ready for review.",
    timestamp: "8 min ago",
    read: false,
    permission: "enquiries.view",
  },
  {
    id: "n2",
    category: "publishing",
    title: "Content submitted for review",
    detail: "The freight service page has a pending draft.",
    timestamp: "42 min ago",
    read: false,
    permission: "website.view",
  },
  {
    id: "n3",
    category: "application",
    title: "Application received",
    detail: "A demonstration application was added to the review queue.",
    timestamp: "2 hr ago",
    read: false,
    permission: "recruitment.view",
  },
  {
    id: "n4",
    category: "cargo",
    title: "Tracking record updated",
    detail: "An operations demonstration record was updated.",
    timestamp: "Yesterday",
    read: true,
    permission: "cargo.view",
  },
  {
    id: "n5",
    category: "security",
    title: "Security settings reviewed",
    detail: "Account security preferences were viewed.",
    timestamp: "2 days ago",
    read: true,
  },
];

export const demoActivity: ActivityRecord[] = [
  {
    id: "a1",
    action: "Homepage introduction submitted for review",
    actor: "Website Manager",
    timestamp: "Today, 10:24",
    category: "Website",
    permission: "website.view",
  },
  {
    id: "a2",
    action: "New customer enquiry received",
    actor: "System demonstration",
    timestamp: "Today, 09:48",
    category: "Enquiries",
    permission: "enquiries.view",
  },
  {
    id: "a3",
    action: "Quote request assigned for follow-up",
    actor: "Customer Support",
    timestamp: "Yesterday, 16:10",
    category: "Quotes",
    permission: "enquiries.view",
  },
  {
    id: "a4",
    action: "Vacancy draft prepared",
    actor: "HR Manager",
    timestamp: "Yesterday, 13:32",
    category: "Recruitment",
    permission: "recruitment.view",
  },
  {
    id: "a5",
    action: "Administrator invitation interface opened",
    actor: "Super Admin",
    timestamp: "Monday, 11:05",
    category: "Administration",
    permission: "administrators.view",
  },
];

export const adminNavigation: AdminNavItem[] = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: "grid",
    permission: "dashboard.view",
    implemented: true,
  },
  {
    label: "Website Management",
    path: "/admin/website",
    icon: "website",
    permission: "website.view",
    children: [
      {
        label: "Homepage",
        path: "/admin/website/homepage",
        icon: "dot",
        permission: "website.view",
      },
      { label: "About Us", path: "/admin/website/about", icon: "dot", permission: "website.view" },
      {
        label: "Services",
        path: "/admin/website/services",
        icon: "dot",
        permission: "website.view",
      },
      { label: "FAQs", path: "/admin/website/faqs", icon: "dot", permission: "website.view" },
      {
        label: "Media Library",
        path: "/admin/website/media",
        icon: "dot",
        permission: "website.view",
      },
    ],
  },
  {
    label: "Enquiries & Quotations",
    path: "/admin/enquiries",
    icon: "inbox",
    permission: "enquiries.view",
    children: [
      {
        label: "Customer Enquiries",
        path: "/admin/enquiries/customers",
        icon: "dot",
        permission: "enquiries.view",
      },
      {
        label: "Quote Requests",
        path: "/admin/enquiries/quotes",
        icon: "dot",
        permission: "enquiries.view",
      },
    ],
  },
  {
    label: "Recruitment",
    path: "/admin/recruitment",
    icon: "briefcase",
    permission: "recruitment.view",
    children: [
      {
        label: "Job Vacancies",
        path: "/admin/recruitment/vacancies",
        icon: "dot",
        permission: "recruitment.view",
      },
      {
        label: "Applications",
        path: "/admin/recruitment/applications",
        icon: "dot",
        permission: "recruitment.view",
      },
    ],
  },
  {
    label: "Cargo Operations",
    path: "/admin/cargo",
    icon: "route",
    permission: "cargo.view",
    children: [
      {
        label: "Cargo Tracking",
        path: "/admin/cargo/tracking",
        icon: "dot",
        permission: "cargo.view",
      },
    ],
  },
  {
    label: "Administration",
    path: "/admin/administration",
    icon: "shield",
    permission: "administrators.view",
    children: [
      {
        label: "Administrators",
        path: "/admin/administration/users",
        icon: "dot",
        permission: "administrators.view",
      },
      {
        label: "Roles & Permissions",
        path: "/admin/administration/roles",
        icon: "dot",
        permission: "administrators.view",
      },
    ],
  },
  { label: "Notifications", path: "/admin/notifications", icon: "bell", implemented: true },
  {
    label: "Activity & Audit Logs",
    path: "/admin/audit",
    icon: "history",
    permission: "audit.view",
  },
  {
    label: "Website Settings",
    path: "/admin/settings",
    icon: "settings",
    permission: "settings.manage",
  },
];

export const hasPermission = (user: AdminUser, permission?: Permission) =>
  !permission || (user.permissions ?? user.roles?.flatMap((role) => role.permissions) ?? user.role.permissions).includes(permission);
