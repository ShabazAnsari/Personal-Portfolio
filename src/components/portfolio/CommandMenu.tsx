import { useEffect, useState } from "react";
import {
  User,
  Sparkles,
  Wrench,
  FolderGit2,
  Trophy,
  GraduationCap,
  Award,
  Globe,
  Mail,
  Home,
  Download,
  Github,
  Linkedin,
  Code2,
  Sun,
  Moon,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { profile } from "@/lib/portfolio-data";

const sections = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "profiles", label: "Coding Profiles", icon: Globe },
  { id: "contact", label: "Contact", icon: Mail },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    const onOpen = () => setOpen(true);
    window.addEventListener("open-command-menu", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-menu", onOpen);
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openUrl = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const toggleTheme = () => {
    setOpen(false);
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  const downloadResume = () => {
    setOpen(false);
    const a = document.createElement("a");
    a.href = profile.resumeUrl;
    a.download = "";
    a.click();
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Jump to a section, link, or action…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {sections.map((s) => (
            <CommandItem
              key={s.id}
              value={`nav ${s.label}`}
              onSelect={() => go(s.id)}
            >
              <s.icon className="mr-2 h-4 w-4" />
              {s.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem value="action resume" onSelect={downloadResume}>
            <Download className="mr-2 h-4 w-4" />
            Download Resume
          </CommandItem>
          <CommandItem value="action theme" onSelect={toggleTheme}>
            <Sun className="mr-2 h-4 w-4 dark:hidden" />
            <Moon className="mr-2 hidden h-4 w-4 dark:block" />
            Toggle theme
          </CommandItem>
          <CommandItem
            value="action email"
            onSelect={() => {
              setOpen(false);
              window.location.href = profile.socials.email;
            }}
          >
            <Mail className="mr-2 h-4 w-4" />
            Email me
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Links">
          <CommandItem
            value="link github"
            onSelect={() => openUrl(profile.socials.github)}
          >
            <Github className="mr-2 h-4 w-4" />
            GitHub
            <CommandShortcut>@ShabazAnsari</CommandShortcut>
          </CommandItem>
          <CommandItem
            value="link linkedin"
            onSelect={() => openUrl(profile.socials.linkedin)}
          >
            <Linkedin className="mr-2 h-4 w-4" />
            LinkedIn
          </CommandItem>
          <CommandItem
            value="link leetcode"
            onSelect={() => openUrl(profile.socials.leetcode)}
          >
            <Code2 className="mr-2 h-4 w-4" />
            LeetCode
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
