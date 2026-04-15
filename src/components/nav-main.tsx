"use client";

import {
  CreditCard,
  Frame,
  Image,
  Images,
  Layers,
  Settings2,
  SquareTerminal,
} from "lucide-react";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: SquareTerminal,
  },
  {
    title: "Generate Image",
    url: "/image-generation",
    icon: Image,
  },
  {
    title: "My Models",
    url: "/models",
    icon: Frame,
  },
  {
    title: "Train Model",
    url: "/model-training",
    icon: Layers,
  },
  {
    title: "My Images",
    url: "/gallery",
    icon: Images,
  },
  {
    title: "Billing",
    url: "/billing",
    icon: CreditCard,
  },
  {
    title: "Settings",
    url: "/account-settings",
    icon: Settings2,
  },
];

export function NavMain() {
  const pathname = usePathname();

  return (
    /* FIX: Added 'bg-white' to ensure it's not transparent.
       Added 'h-full' and 'z-50' to make sure it covers the area 
       and stays above the dashboard content.
    */
    <SidebarGroup className="bg-white h-full z-50">
      <SidebarMenu>
        {navItems.map((item) => (
          <Link
            key={item.title}
            href={item.url}
            className={cn(
              "rounded-md transition-all duration-200 block",
              pathname === item.url
                ? "bg-slate-100 text-black font-semibold" // active state background
                : "text-muted-foreground hover:bg-slate-50 hover:text-black" // hover state
            )}
          >
            <SidebarMenuItem>
              <SidebarMenuButton tooltip={item.title} className="w-full">
                {item.icon && <item.icon className="w-5 h-5" />}
                <span className="text-sm">{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </Link>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
