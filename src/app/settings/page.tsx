import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Bell, Moon, Laptop, Globe, Eye } from "lucide-react";

const SettingItem = ({ icon: Icon, title, desc, active = false }: any) => (
  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 transition-colors hover:border-accent-primary/20">
    <div className="flex items-center gap-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary/10 text-accent-primary">
        <Icon size={20} />
      </div>
      <div>
        <div className="text-sm font-bold text-white">{title}</div>
        <div className="text-[12px] text-zinc-500">{desc}</div>
      </div>
    </div>
    <div className={`h-6 w-11 rounded-full transition-colors cursor-pointer flex items-center px-1 ${active ? 'bg-accent-primary' : 'bg-zinc-800'}`}>
      <div className={`h-4 w-4 rounded-full bg-white transition-transform ${active ? 'translate-x-5' : 'translate-x-0'}`} />
    </div>
  </div>
);

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 transition-all duration-300 md:ml-20 xl:ml-64">
        <div className="mx-auto max-w-[800px] px-6 py-8 md:px-10 lg:py-12">
          <header className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Settings</h1>
            <p className="text-zinc-400">Manage your system preferences and theme.</p>
          </header>
          
          <div className="space-y-10">
            <section>
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 px-1">Appearance</h3>
              <div className="space-y-3">
                <SettingItem 
                  icon={Moon} 
                  title="Dark Mode" 
                  desc="Optimize the interface for low-light environments" 
                  active={true}
                />
                <SettingItem 
                  icon={Eye} 
                  title="Reduced Motion" 
                  desc="Minimize the amount of non-essential animations" 
                />
              </div>
            </section>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 px-1">Notifications</h3>
              <div className="space-y-3">
                <SettingItem 
                  icon={Bell} 
                  title="Email Updates" 
                  desc="Receive weekly digests and course reminders" 
                  active={true}
                />
                <SettingItem 
                  icon={Laptop} 
                  title="Desktop Push" 
                  desc="Get instant alerts for new course materials" 
                />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
