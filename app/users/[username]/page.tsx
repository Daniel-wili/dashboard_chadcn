import CardList from "@/components/CardList";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Sheet, SheetTrigger, } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AppLineChart from "@/components/AppLineChart";

export default function SingleUserpage() {
  return (
    <div className="">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbLink href="/users">Users</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbPage>Daniel Dev</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>

        {/* contenu */}
        <div className="mt-4 flex flex-col xl:flex-row gap-8">
            {/* gauche */}
            <div className="w-full xl:w-1/3 space-y-6">
                {/* division des etiquettes */}
                <div className="bg-primary-foreground p-4 rounded-lg">
                    <h1 className="text-xl font-semibold">User Badges</h1>
                    <div className="flex gap-4 mt-4">
                        <HoverCard>
                            <HoverCardTrigger>
                                <BadgeCheck size={36} className="rounded-full bg-blue-500/30 border border-blue-500/50 p-2"/>
                            </HoverCardTrigger>
                            <HoverCardContent>
                                <h1 className="font-bold mb-2">Verified User</h1>
                                <p className="text-sm text-muted-foreground">
                                    This user has been verified by the admin.
                                </p>
                            </HoverCardContent>
                        </HoverCard>
                        <HoverCard>
                            <HoverCardTrigger>
                                <Shield size={36} className="rounded-full bg-green-800/30 border border-green-800/50 p-2"/>
                            </HoverCardTrigger>
                            <HoverCardContent>
                                <h1 className="font-bold mb-2">Admin</h1>
                                <p className="text-sm text-muted-foreground">
                                    Admin users has access to all features and can manage users.
                                </p>
                            </HoverCardContent>
                        </HoverCard>
                        <HoverCard>
                            <HoverCardTrigger>
                                <Candy size={36} className="rounded-full bg-yellow-500/30 border border-yellow-500/50 p-2"/>
                            </HoverCardTrigger>
                            <HoverCardContent>
                                <h1 className="font-bold mb-2">Awarded</h1>
                                <p className="text-sm text-muted-foreground">
                                    This user has been awarded for their contributions.
                                </p>
                            </HoverCardContent>
                        </HoverCard>
                        <HoverCard>
                            <HoverCardTrigger>
                                <Citrus size={36} className="rounded-full bg-orange-500/30 border border-orange-500/50 p-2"/>
                            </HoverCardTrigger>
                            <HoverCardContent>
                                <h1 className="font-bold mb-2">Popular</h1>
                                <p className="text-sm text-muted-foreground">
                                    This user has been popular in the community.
                                </p>
                            </HoverCardContent>
                        </HoverCard>
                    </div>
                </div>
                {/* division des informations */}
                <div className="bg-primary-foreground p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <h1 className="text-xl font-semibold">User Informations</h1>
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button>Edit User</Button>
                            </SheetTrigger>
                            <EditUser/>
                        </Sheet>
                    </div>
                    <div className="space-y-4 mt-4">
                        <div className="flex flex-col gap-2 mb-8">
                            <p className="text-sm text-muted-foreground">
                                Profile Completion
                                <Progress value={66} />
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold">Username:</span>
                            <span>Daniel Dev</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold">Email:</span>
                            <span>daniel.dev@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold">Phone:</span>
                            <span>+237 687576832</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold">Location:</span>
                            <span>New York, NY</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold">Role:</span>
                            <Badge>Admin</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-4">
                            Joined on 2026.03.10
                        </p>
                    </div>
                </div>
                {/* liste */}
                <div className="bg-primary-foreground p-4 rounded-lg">
                    <CardList title="Recent Transactions" />
                </div>
            </div>

            {/* droite */}
            <div className="w-full xl:w-2/3 space-y-6">
                {/* division des utilisateurs */}
                <div className="bg-primary-foreground p-4 rounded-lg space-y-2">
                    <div className="flex items-center gap-2">
                        <Avatar className="size-12">
                            <AvatarImage src="/p_20-4.jpg"/>
                            <AvatarFallback>DD</AvatarFallback>
                        </Avatar>
                        <h1 className="text-xl font-semibold">Daniel Dev</h1>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci eos aperiam amet. Amet ut maxime 
                        repellendus labore impedit. Recusandae dolores cumque sunt autem commodi id atque debitis aperiam, non quae.
                    </p>
                </div>
                {/* division des Chart */}
                <div className="bg-primary-foreground p-4 rounded-lg">
                    <h1 className="text-xl font-semibold">User Activity</h1>
                    <AppLineChart/>
                </div>
            </div>
        </div>
    </div>
  )
}
