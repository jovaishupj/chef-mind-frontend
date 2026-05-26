"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Search, ChefHat, Sparkles, ArrowRight } from "lucide-react";

const QUICK_SUGGESTIONS = [
  "Butter Chicken",
  "Pasta Carbonara",
  "Sushi Rolls",
  "Caesar Salad",
  "Beef Tacos",
  "Chocolate Cake",
  "Vegetable Stir Fry",
  "Tom Yum Soup",
];

const HowToCookModal = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = query.trim();
    if (!name) return;
    router.push(`/recipe?cook=${encodeURIComponent(name)}`);
    setQuery("");
    onClose?.();
  };

  const handleSuggestion = (name) => {
    router.push(`/recipe?cook=${encodeURIComponent(name)}`);
    setQuery("");
    onClose?.();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose?.()}>
      <DialogContent className="max-w-lg rounded-3xl border border-yellow-100 bg-gradient-to-b from-[#fffdf6] to-white p-0 shadow-2xl shadow-yellow-100/50 overflow-hidden">

        {/* HEADER */}
        <DialogHeader className="px-8 pt-8 pb-0">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-300 shadow-lg shadow-yellow-200">
            <ChefHat className="h-6 w-6 text-stone-800" />
          </div>
          <DialogTitle className="text-2xl font-black text-stone-800">
            How to Cook?
          </DialogTitle>
          <DialogDescription className="text-sm text-stone-500">
            Type any dish name — we&apos;ll generate the full recipe with AI
          </DialogDescription>
        </DialogHeader>

        {/* SEARCH FORM */}
        <form onSubmit={handleSubmit} className="px-8 pt-6 pb-2">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                autoFocus
                type="text"
                placeholder="e.g., Butter Chicken, Pasta…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-2xl border border-stone-200 bg-white py-3 pl-11 pr-4 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all focus:border-yellow-300 focus:ring-2 focus:ring-yellow-100"
              />
            </div>
            <button
              type="submit"
              disabled={!query.trim()}
              className="flex items-center gap-1.5 rounded-2xl bg-yellow-300 px-5 py-3 text-sm font-black text-stone-800 shadow-sm transition-all hover:bg-yellow-400 disabled:opacity-40"
            >
              <ArrowRight className="h-4 w-4" />
              Cook It
            </button>
          </div>
        </form>

        {/* QUICK SUGGESTIONS */}
        <div className="px-8 pb-8 pt-4">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-bold text-stone-500">
            <Sparkles className="h-3.5 w-3.5 text-yellow-400" />
            Quick picks
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_SUGGESTIONS.map((name) => (
              <button
                key={name}
                onClick={() => handleSuggestion(name)}
                className="rounded-full border border-yellow-200 bg-yellow-50 px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-all hover:border-yellow-400 hover:bg-yellow-100 hover:text-stone-900"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HowToCookModal;
