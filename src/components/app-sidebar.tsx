'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Gamepad2, LayoutDashboard, Trophy, User as UserIcon, Shield, FileQuestion, Users } from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

const playerRoutes = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/profile', label: 'Profile', icon: UserIcon },
];

const adminRoutes = [
  { href: '/admin/dashboard', label: 'Admin Dashboard', icon: Shield },
  { href: '/admin/questions', label: 'Questions', icon: FileQuestion },
  { href: '/admin/users', label: 'Users', icon: Users },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
          <Gamepad2 className="w-8 h-8 text-primary" />
          <span className="font-bold text-lg text-primary group-data-[collapsible=icon]:hidden">
            QuizTime
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {playerRoutes.map((route) => (
            <SidebarMenuItem key={route.href}>
              <Link href={route.href} passHref>
                <SidebarMenuButton isActive={isActive(route.href)} tooltip={route.label}>
                  <route.icon />
                  <span>{route.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        {user?.role === 'admin' && (
          <SidebarGroup>
            <SidebarGroupLabel>Admin</SidebarGroupLabel>
            <SidebarMenu>
              {adminRoutes.map((route) => (
                <SidebarMenuItem key={route.href}>
                  <Link href={route.href} passHref>
                    <SidebarMenuButton isActive={isActive(route.href)} tooltip={route.label}>
                      <route.icon />
                      <span>{route.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        {/* Footer content can go here */}
      </SidebarFooter>
    </>
  );
}
