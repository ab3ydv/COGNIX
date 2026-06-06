import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { User, Mail, Shield, Bell } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 transition-all duration-300 md:ml-20 xl:ml-64">
        <div className="mx-auto max-w-[800px] px-6 py-8 md:px-10 lg:py-12">
          <header className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Profile</h1>
            <p className="text-zinc-400">Personalize your learning experience.</p>
          </header>

          <div className="space-y-8">
            <section className="rounded-3xl border border-card-border bg-card-bg p-8">
              <div className="flex items-center gap-6 mb-8">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-3xl font-bold text-white">
                  AY
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Abhishek Yadav</h2>
                  <p className="text-zinc-500 text-sm">Member since June 2026</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Display Name</label>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-white">
                    <User size={18} className="text-zinc-500" />
                    <span>Abhishek Yadav</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Email Address</label>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-white">
                    <Mail size={18} className="text-zinc-500" />
                    <span>abhishek@example.com</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-card-border bg-card-bg p-8">
              <h3 className="text-lg font-bold text-white mb-6">Security & Privacy</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-4">
                    <Shield className="text-emerald-500" size={20} />
                    <div>
                      <div className="text-sm font-bold text-white">Two-Factor Authentication</div>
                      <div className="text-xs text-zinc-500">Protect your account with extra security</div>
                    </div>
                  </div>
                  <div className="h-6 w-11 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center px-1">
                    <div className="h-4 w-4 rounded-full bg-emerald-500 translate-x-5" />
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

