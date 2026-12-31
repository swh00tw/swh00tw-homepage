"use client";
import { createContext, useContext, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { basePath } from "./constant";

export type HeaderbarLink = {
  label: string;
  href: string;
  allowClose?: boolean;
};

type OpenTabContextType = {
  openTabs: HeaderbarLink[];
  pushTab: (tab: HeaderbarLink) => void;
  closeTab: (tabLabel: string) => void;
};

const openTabContext = createContext<OpenTabContextType>({
  openTabs: [],
  pushTab: () => {},
  closeTab: () => {},
});

const fixedLinks: HeaderbarLink[] = [
  { label: "index", href: basePath, allowClose: false },
  { label: "/about", href: `${basePath}/about`, allowClose: false },
  { label: "/projects", href: `${basePath}/projects`, allowClose: false },
  { label: "/log", href: `${basePath}/log`, allowClose: false },
];

export function OpenTabsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [openTabs, setOpenTabs] = useState<HeaderbarLink[]>(fixedLinks);
  const router = useRouter();

  const pushTab = (tab: HeaderbarLink) => {
    if (!openTabs.some((t) => t.href === tab.href)) {
      setOpenTabs([...openTabs, tab]);
    }
  };

  const closeTab = (tabHref: string) => {
    setOpenTabs(
      openTabs.filter((t) => (t.href === tabHref ? !t.allowClose : true)),
    );
    // if the tab is the current tab, navigate to the previous tab
    if (pathname === tabHref) {
      if (window?.history?.length === 1) {
        router.push(basePath);
      } else {
        router.back();
      }
    }
  };

  return (
    <openTabContext.Provider value={{ openTabs, pushTab, closeTab }}>
      {children}
    </openTabContext.Provider>
  );
}

export function useOpenTabs() {
  return useContext(openTabContext);
}
