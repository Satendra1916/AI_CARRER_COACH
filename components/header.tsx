import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";
import { ChevronDown, FileText, GraduationCap, LayoutDashboard, PenBox, StarsIcon } from "lucide-react";
// import { Button } from "@/components/ui/button"
import { cookies } from "next/headers";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const Header =async() => {
  // await checkUser();

    return( 
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-backgound/60 ">

        <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Logo"
                width={200}
                height={60}
                className="h-12 py-1 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center space-x-2 md:space-x-4">
                <SignedIn>
                    <Link href="/dashboard">
                      <Button variant="outline">
                        <LayoutDashboard className="h-4 w-4"/>
                        <span className="hidden md:block">Industry Insights</span>
                        
                      </Button>
                    </Link>
                

               <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                     <Button>
                        <StarsIcon className="h-4 w-4"/>
                        <span className="hidden md:block">Growth Tools</span>
                        <ChevronDown className="h-4 w-4"/>
                      </Button>
                  </DropdownMenuTrigger>
                 <DropdownMenuContent>
                   <DropdownMenuGroup>
                     <DropdownMenuItem>
                        <Link href="/resume" className="flex items-center gap-2">
                            <FileText className="h-4 w-4"/>
                            <span>Build Resume</span>
                        </Link>

                     </DropdownMenuItem>
                     <DropdownMenuItem>
                          <Link href="/ai-cover-letter" className="flex items-center gap-2">
                            <PenBox className="h-4 w-4"/>
                            Cover Latter
                        </Link>
                     </DropdownMenuItem>
                   </DropdownMenuGroup>
                  <DropdownMenuGroup>
                  <DropdownMenuItem>
                     <Link href="/interview" className="flex items-center gap-2">
                            <GraduationCap className="h-4 w-4"/>
                            Interview Prep
                        </Link>
                  </DropdownMenuItem>
                   </DropdownMenuGroup>
                </DropdownMenuContent>
               </DropdownMenu>
               </SignedIn>
               <SignedOut>
                <SignInButton>
                    <Button variant="outline">Sign In</Button>
                </SignInButton>
              </SignedOut>

              <SignedIn>
                <UserButton 
                appearance={{
                    elements:{
                        avatarBox: "w-10 h-10",
                        userButtonPopoverCard:"shadow-x1",
                        userPreviewMainIdentifier:"font-semibold",
                    },
                }}
                afterSignOutUrl="/"
                />
              </SignedIn>
         </div>
        </nav>
    </header>
    );
};

export default Header;





