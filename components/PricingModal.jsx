"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Check, Sparkles, Crown } from "lucide-react";
import UpgradeButton from "./UpgradeButton";

const freeFeatures = [
  "10 pantry scans per month",
  "5 AI meal recommendations",
  "Standard support",
  "Standard recipes",
];

const proFeatures = [
  "Unlimited pantry scans",
  "Unlimited AI recipes",
  "Priority support",
  "Nutritional analysis",
  "Chef tips & tricks",
  "Ingredient substitutions",
];

const PricingModal = ({ isOpen, onClose, subscriptionTier }) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose?.()}>
      <DialogContent className="max-w-2xl rounded-3xl border border-yellow-100 bg-gradient-to-b from-[#fffdf6] to-white p-0 shadow-2xl shadow-yellow-100/40 overflow-hidden">
        {/* HEADER */}
        <DialogHeader className="items-center px-8 pt-8 pb-0 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-amber-700 shadow-sm">
            <Sparkles className="h-4 w-4 text-yellow-500" />
            <span>Upgrade Your Plan</span>
          </div>
          <DialogTitle className="text-3xl font-black text-stone-800">
            Unlock the Full Kitchen
          </DialogTitle>
          <DialogDescription className="mt-2 text-stone-500">
            Get unlimited scans and AI-powered recipes every day
          </DialogDescription>
        </DialogHeader>

        {/* PRICING CARDS */}
        <div className="grid grid-cols-2 gap-4 px-8 pt-6 pb-8">
          {/* FREE */}
          <div className="relative overflow-hidden rounded-2xl border border-yellow-100 bg-white p-6 shadow-sm">
            <div className="inline-flex rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-600">
              Free Plan
            </div>
            <div className="mt-4 flex items-end gap-1">
              <span className="text-4xl font-black text-stone-800">$0</span>
              <span className="pb-1 text-sm text-stone-500">/mo</span>
            </div>
            <p className="mt-1 text-xs text-stone-500">Perfect for casual cooks</p>
            <div className="mt-5 space-y-3">
              {freeFeatures.map((f) => (
                <div key={f} className="flex items-center gap-2.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-100">
                    <Check className="h-3 w-3 text-amber-700" />
                  </div>
                  <span className="text-xs text-stone-600">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* PRO */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-yellow-300 bg-gradient-to-br from-[#fff8e8] to-[#fff3d6] p-6 shadow-lg shadow-yellow-100/60">
            <div className="absolute right-3 top-3 rounded-full bg-yellow-300 px-2.5 py-1 text-xs font-black text-stone-800 shadow-sm">
              POPULAR
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-amber-700">
              <Crown className="h-3 w-3" />
              Pro Plan
            </div>
            <div className="mt-4 flex items-end gap-1">
              <span className="text-4xl font-black text-amber-600">$7.99</span>
              <span className="pb-1 text-sm text-stone-500">/mo</span>
            </div>
            <p className="mt-1 text-xs text-stone-600">For serious home cooks</p>
            <div className="mt-5 space-y-3">
              {proFeatures.map((f) => (
                <div key={f} className="flex items-center gap-2.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-300">
                    <Check className="h-3 w-3 text-stone-800" />
                  </div>
                  <span className="text-xs font-medium text-stone-700">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA FOOTER */}
        <div className="border-t border-yellow-100 bg-[#fffdf6] px-8 py-5">
          <UpgradeButton subscriptionTier={subscriptionTier} />
          <p className="mt-3 text-center text-xs text-stone-400">
            Cancel anytime • No hidden fees • Instant access
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PricingModal;
