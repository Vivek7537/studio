import React from 'react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from './ui/sidebar';
import Logo from './logo';
import {
  LayoutDashboard,
  Package,
  Users,
  LogOut,
  Settings,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import Link from 'next/link';

const AppSidebar = () => {
  const { user, logout, role } = useAuth();

  const navItems = [
    {
      href: '/dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
      roles: ['OWNER', 'LEAD_DESIGNER', 'DESIGNER'],
    },
    {
      href: '/orders',
      icon: Package,
      label: 'Orders',
      roles: ['OWNER', 'LEAD_DESIGNER', 'DESIGNER'],
    },
    {
      href: '/team',
      icon: Users,
      label: 'Team',
      roles: ['OWNER', 'LEAD_DESIGNER'],
    },
  ];

  return (
    <>
      <SidebarHeader>
        <Logo className="text-primary-foreground" />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map(
            (item) =>
              role &&
              item.roles.includes(role) && (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    className="text-sidebar-foreground/80 hover:text-sidebar-foreground"
                    // Implement active state detection
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="text-sidebar-foreground/80 hover:text-sidebar-foreground"
              onClick={logout}
            >
              <button>
                <LogOut />
                <span>Logout</span>
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-3 p-2 border-t border-sidebar-border mt-2">
            <Avatar className="h-9 w-9">
              <AvatarImage src={user?.avatarUrl} alt={user?.name} />
              <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className='overflow-hidden'>
                <p className="font-semibold text-sm truncate">{user?.name}</p>
                <p className="text-xs text-sidebar-foreground/70 truncate">{user?.email}</p>
            </div>
        </div>
      </SidebarFooter>
    </>
  );
};

export default AppSidebar;
