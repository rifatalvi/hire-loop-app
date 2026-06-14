


import { getUserSession } from "@/lib/core/session";
import { Bars, Bell, Bookmark, Briefcase, CreditCard, Envelope, FileText, Gear, House, Magnifier, Person } from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import { Building, Grid, Users } from "lucide-react";
import Link from "next/link";

export async function SideBarManue() {
  //  const { data: session, isPending } = authClient.useSession();
  //    const users = session?.user;
  const users = await getUserSession()

  const recruiterNavItems = [
    { icon: House, href: "/Dashboard/recruiter", label: "Home" },
    { icon: Magnifier, href: "/Dashboard/recruiter/job", label: "Jobs" },
    { icon: Bell, href: "/Dashboard/recruiter/job/new", label: "Post A Job" },
    { icon: Briefcase, href: "/Dashboard/recruiter/company", label: "Company Profile" },
    { icon: Envelope, href: "/messages", label: "Messages" },
    { icon: Person, href: "/profile", label: "Profile" },
    { icon: Gear, href: "/settings", label: "Settings" },
  ];
  const seekerNavItems = [
    {
      icon: Grid,
      href: "/Dashboard/seeker",
      label: "Dashboard"
    },
    {
      icon: Magnifier,
      href: "/Dashboard/seeker/jobs",
      label: "Jobs"
    },
    {
      icon: Bookmark,
      href: "/Dashboard/seeker/saved-jobs",
      label: "Saved Jobs"
    },
    {
      icon: FileText,
      href: "/Dashboard/seeker/applications",
      label: "Applications"
    },
    {
      icon: CreditCard,
      href: "/Dashboard/seeker/billing",
      label: "Billing"
    },
    {
      icon: Gear,
      href: "/Dashboard/seeker/settings",
      label: "Settings"
    },
  ];
  const adminNavLinks = [
    { icon: House, href: "/Dashboard/admin", label: "Dashboard" },
    { icon: Users, href: "/Dashboard/admin/users", label: "Users" },
    { icon: Building, href: "/Dashboard/admin/companies", label: "Companies" },
    { icon: Briefcase, href: "/Dashboard/admin/jobs", label: "Jobs" },
    { icon: CreditCard, href: "/Dashboard/admin/payments", label: "Payments" },
    { icon: Gear, href: "/Dashboard/admin/settings", label: "Settings" },
  ];
  const sidebarItems = {
    recruiter: recruiterNavItems,
    seeker: seekerNavItems,
    admin: adminNavLinks
  }
  const navItems = sidebarItems[users?.role || 'seeker'] || [];

  const navContent = <nav className="flex flex-col gap-1">
    {navItems.map((item) => (
      <Link
        key={item.label}
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
        type="button"
        href={item?.href}
      >
        <item.icon className="size-5 text-muted" />
        {item.label}
      </Link>
    ))}
  </nav>
  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-default p-4 lg:block">
        {navContent}
      </aside>
      <Drawer>
        <Button className="lg:hidden" variant="secondary">
          <Bars />
          Menu
        </Button>
        <Drawer.Backdrop>
          <Drawer.Content placement="left">
            <Drawer.Dialog>
              <Drawer.CloseTrigger />
              <Drawer.Header>
                <Drawer.Heading>Navigation</Drawer.Heading>
              </Drawer.Header>
              <Drawer.Body>
                {navContent}
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}