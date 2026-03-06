'use client';

import { LogOut, Moon, Settings, SquareMenu, Sun, User } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "next-themes"
import { SidebarTrigger, useSidebar } from "./ui/sidebar";

export default function Navbar() {
    const { theme, setTheme } = useTheme()
    const {toggleSidebar} = useSidebar()

  return (
    <nav className="flex p-4 items-center justify-between">
      {/* coté gauche */}
      <SidebarTrigger/>
      {/* <Button variant="outline" onClick={toggleSidebar}>Custom Button</Button> */}

      {/* coté droit */}
        <div className="flex items-center gap-4">
            <Link href="/">Dashboard</Link>

            {/* theme */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                    <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                    <span className="sr-only">Toggle theme</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setTheme("light")}>
                        Light
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setTheme("dark")}>
                        Dark
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setTheme("system")}>
                        System
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            {/* bouton utilisateur */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    {/* <Avatar>
                        <AvatarImage src="https://avatars.githubusercontent.com/u/1486366" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar> */}
                    <img src="/p_20-4.jpg" alt="logo" width={30} height={30} className="rounded-full" />
                </DropdownMenuTrigger>
                <DropdownMenuContent sideOffset={10}>
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuItem>
                            <User className="w-[1.2rem] h-[1.2rem] mr-2" />
                            Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Settings className="w-[1.2rem] h-[1.2rem] mr-2" />
                            Setthings
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive">
                            <LogOut className="w-[1.2rem] h-[1.2rem] mr-2" />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    </nav>
  )
}
