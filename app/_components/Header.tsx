"use client";

import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Plane,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

const menuOptions = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Pricing",
    path: "/pricing",
  },
  {
    name: "Contact Us",
    path: "/contact-us",
  },
];

const Header = () => {
  const { user } = useUser();
  const path = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (menuPath: string) => {
    if (menuPath === "/") return path === "/";
    return path.startsWith(menuPath);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ================= LOGO ================= */}
        <Link
          href="/"
          className="flex"
        >
          <div className="relative flex h-10 w-10 transition-transform duration-300 hover:scale-105">
            <img
              src="/Logo.png"
              alt=""
              sizes="40px"
              className="object-cover"
            />
          </div>

          <div className="hidden sm:block">
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight">
                Trip Pilot
              </span>
              <Sparkles className="h-3.5 w-3.5 text-primary" />
            </div>

            <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
              AI Travel Planner
            </p>
          </div>
        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border bg-muted/40 p-1 md:flex">
          {menuOptions.map((menu) => {
            const active = isActive(menu.path);

            return (
              <Link
                href={menu.path}
                key={menu.path}
                className={`
                  relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200
                  ${
                    active
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
                  }
                `}
              >
                {menu.name}
              </Link>
            );
          })}
        </nav>

        {/* ================= DESKTOP ACTIONS ================= */}
        <div className="hidden items-center gap-3 md:flex">
          {!user ? (
            <SignInButton mode="modal">
              <Button className="rounded-full px-5 shadow-sm">
                Get Started
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </SignInButton>
          ) : (
            <>
              {path === "/create-new-trip" ? (
                <Link href="/my-trips">
                  <Button
                    variant="outline"
                    className="rounded-full px-5"
                  >
                    My Trips
                  </Button>
                </Link>
              ) : (
                <Link href="/create-new-trip">
                  <Button className="rounded-full px-5 shadow-sm">
                    <Plane className="mr-2 h-4 w-4" />
                    Create New Trip
                  </Button>
                </Link>
              )}

              <div className="ml-1 border-l pl-3">
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "h-9 w-9",
                    },
                  }}
                />
              </div>
            </>
          )}
        </div>

        {/* ================= MOBILE ================= */}
        <div className="flex items-center gap-2 md:hidden">
          {user && (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-9 w-9",
                },
              }}
            />
          )}

          <Button
            variant="outline"
            size="icon"
            className="rounded-xl"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {mobileOpen && (
        <div className="border-t bg-background px-4 pb-4 md:hidden">
          <div className="mx-auto max-w-7xl space-y-2 pt-3">

            {menuOptions.map((menu) => {
              const active = isActive(menu.path);

              return (
                <Link
                  href={menu.path}
                  key={menu.path}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition
                    ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }
                  `}
                >
                  <span>{menu.name}</span>

                  <ChevronRight className="h-4 w-4" />
                </Link>
              );
            })}

            <div className="pt-2">
              {!user ? (
                <SignInButton mode="modal">
                  <Button
                    className="h-11 w-full rounded-xl"
                    onClick={() => setMobileOpen(false)}
                  >
                    Get Started
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </SignInButton>
              ) : path === "/create-new-trip" ? (
                <Link
                  href="/my-trips"
                  onClick={() => setMobileOpen(false)}
                >
                  <Button
                    variant="outline"
                    className="h-11 w-full rounded-xl"
                  >
                    My Trips
                  </Button>
                </Link>
              ) : (
                <Link
                  href="/create-new-trip"
                  onClick={() => setMobileOpen(false)}
                >
                  <Button className="h-11 w-full rounded-xl">
                    <Plane className="mr-2 h-4 w-4" />
                    Create New Trip
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;