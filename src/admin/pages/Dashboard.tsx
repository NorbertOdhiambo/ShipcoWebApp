import { demoActivity, demoRoles, demoStats, hasPermission } from "../demoData";
import type { AdminRole, AdminUser, Permission } from "../types";
import { AdminIcon } from "../components/AdminIcon";
import { AdminLink } from "../components/AdminShell";

const overviewGroups: {
  title: string;
  description: string;
  icon: string;
  permission: Permission;
  items: [string, string][];
}[] = [
  {
    title: "Enquiries & quotations",
    description: "Customer request workflow",
    icon: "inbox",
    permission: "enquiries.view",
    items: [
      ["New enquiries", "8"],
      ["Unassigned", "6"],
      ["In progress", "10"],
      ["Pending quotes", "9"],
    ],
  },
  {
    title: "Recruitment",
    description: "Hiring workflow preview",
    icon: "briefcase",
    permission: "recruitment.view",
    items: [
      ["Active vacancies", "2"],
      ["New applications", "17"],
      ["Under review", "8"],
      ["Shortlisted", "3"],
    ],
  },
  {
    title: "Cargo operations",
    description: "Tracking workflow preview",
    icon: "route",
    permission: "cargo.view",
    items: [
      ["Active records", "31"],
      ["Recently updated", "12"],
      ["Need attention", "4"],
    ],
  },
  {
    title: "Website management",
    description: "Public content workflow",
    icon: "website",
    permission: "website.view",
    items: [
      ["Published pages", "12"],
      ["Draft content", "7"],
      ["Awaiting review", "5"],
      ["Recent updates", "4"],
    ],
  },
];

const quickActions: {
  label: string;
  detail: string;
  path: string;
  icon: string;
  permission: Permission;
}[] = [
  {
    label: "Create website update",
    detail: "Future content module",
    path: "/admin/website/homepage",
    icon: "website",
    permission: "website.manage",
  },
  {
    label: "Add job vacancy",
    detail: "Future recruitment module",
    path: "/admin/recruitment/vacancies",
    icon: "briefcase",
    permission: "recruitment.manage",
  },
  {
    label: "View new enquiries",
    detail: "Future enquiries module",
    path: "/admin/enquiries/customers",
    icon: "inbox",
    permission: "enquiries.view",
  },
  {
    label: "Review applications",
    detail: "Future recruitment module",
    path: "/admin/recruitment/applications",
    icon: "users",
    permission: "recruitment.view",
  },
  {
    label: "Manage cargo tracking",
    detail: "Future operations module",
    path: "/admin/cargo/tracking",
    icon: "route",
    permission: "cargo.manage",
  },
  {
    label: "Invite administrator",
    detail: "Invitation interface",
    path: "/admin/invitation",
    icon: "shield",
    permission: "administrators.manage",
  },
];

export function Dashboard({
  user,
  onRoleChange,
}: {
  user: AdminUser;
  onRoleChange: (role: AdminRole) => void;
}) {
  const stats = demoStats.filter((item) => hasPermission(user, item.permission));
  const groups = overviewGroups.filter((item) => hasPermission(user, item.permission));
  const activities = demoActivity.filter((item) => hasPermission(user, item.permission));
  const actions = quickActions.filter((item) => hasPermission(user, item.permission));
  const date = new Intl.DateTimeFormat("en-KE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <>
      <section className="admin-demo-banner" role="status">
        <span>DEMONSTRATION MODE</span>
        <p>
          Values and records on this dashboard are frontend examples. No Laravel or MySQL data is
          connected.
        </p>
      </section>

      <section className="admin-welcome">
        <div>
          <span className="admin-kicker">SHIPCO ADMINISTRATION</span>
          <h2>Welcome back, {user.displayName.split(" ")[0]}.</h2>
          <p>
            {date} · Review the areas that need attention and continue where your team left off.
          </p>
        </div>
        <label className="admin-role-preview">
          <span>Preview permission experience</span>
          <select
            value={user.role.id}
            onChange={(event) => {
              const role = demoRoles.find((item) => item.id === event.target.value);
              if (role) onRoleChange(role);
            }}
          >
            {demoRoles.map((role) => (
              <option value={role.id} key={role.id}>
                {role.name}
              </option>
            ))}
          </select>
          <small>Presentation only. Laravel will enforce real authorization.</small>
        </label>
      </section>

      <section className="admin-stat-grid" aria-label="Key performance indicators">
        {stats.map((stat) => (
          <article className="admin-stat-card" key={stat.id}>
            <div>
              <span className="admin-stat-icon">
                <AdminIcon name={stat.icon} />
              </span>
              <small>DEMO</small>
            </div>
            <strong>{stat.value.toString().padStart(2, "0")}</strong>
            <h3>{stat.label}</h3>
            <p>{stat.context}</p>
          </article>
        ))}
      </section>

      <section className="admin-dashboard-grid">
        <div className="admin-panel admin-overview-panel">
          <div className="admin-panel-heading">
            <div>
              <span>WORKSPACE OVERVIEW</span>
              <h2>Current activity by area</h2>
            </div>
            <small>Demonstration values</small>
          </div>
          <div className="admin-overview-grid">
            {groups.map((group) => (
              <article key={group.title}>
                <header>
                  <span>
                    <AdminIcon name={group.icon} />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </header>
                <dl>
                  {group.items.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>

        <aside className="admin-panel admin-quick-panel">
          <div className="admin-panel-heading">
            <div>
              <span>SHORTCUTS</span>
              <h2>Quick actions</h2>
            </div>
          </div>
          <div className="admin-quick-list">
            {actions.map((action) => (
              <AdminLink to={action.path} key={action.label}>
                <span>
                  <AdminIcon name={action.icon} />
                </span>
                <div>
                  <strong>{action.label}</strong>
                  <small>{action.detail}</small>
                </div>
                <AdminIcon name="arrow" size={16} />
              </AdminLink>
            ))}
            {actions.length === 0 && (
              <p className="admin-empty">No write actions are available for this read-only role.</p>
            )}
          </div>
        </aside>
      </section>

      <section className="admin-panel admin-activity-panel">
        <div className="admin-panel-heading">
          <div>
            <span>ADMINISTRATIVE ACTIVITY</span>
            <h2>Recent activity</h2>
          </div>
          {hasPermission(user, "audit.view") && (
            <AdminLink to="/admin/audit">
              View audit module <AdminIcon name="arrow" size={15} />
            </AdminLink>
          )}
        </div>
        <div className="admin-activity-list">
          {activities.map((activity, index) => (
            <article key={activity.id}>
              <div className="activity-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <strong>{activity.action}</strong>
                <p>
                  {activity.actor} · {activity.category}
                </p>
              </div>
              <time>{activity.timestamp}</time>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
