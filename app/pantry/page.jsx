"use client";

import React, { useState, useEffect } from "react";
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Sparkles,
  ChefHat,
  Refrigerator,
  Loader2,
  Crown,
} from "lucide-react";
import Link from "next/link";
import useFetch from "@/hooks/useFetch";
import AddToPantryModal from "@/components/AddToPantryModal";
import PricingModal from "@/components/PricingModal";
import {
  getPantryItems,
  deletePantryItem,
  updatePantryItem,
} from "@/actions/pantry.actions";
import { toast } from "sonner";

const PantryPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ name: "", quantity: "" });
console.log("pantry");
  const {
    data: pantryData,
    loading: pantryLoading,
    fn: fetchPantry,
  } = useFetch(getPantryItems);

  const { loading: deleteLoading, fn: doDelete } = useFetch(deletePantryItem);
  const { loading: updateLoading, fn: doUpdate } = useFetch(updatePantryItem);

  useEffect(() => {
    fetchPantry();
  }, []);

  const items = pantryData?.items || [];
  const isPro = pantryData?.scansLimit === "unlimited";

  const handleDelete = async (id) => {
    const formData = new FormData();
    formData.append("itemId", id);
    const result = await doDelete(formData);
    if (result?.success) {
      toast.success("Item removed from pantry");
      fetchPantry();
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditValues({ name: item.name, quantity: item.quantity });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({ name: "", quantity: "" });
  };

  const handleUpdate = async (id) => {
    const formData = new FormData();
    formData.append("itemId", id);
    formData.append("name", editValues.name);
    formData.append("quantity", editValues.quantity);
    const result = await doUpdate(formData);
    if (result?.success) {
      toast.success("Item updated");
      cancelEdit();
      fetchPantry();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffdf6] via-[#fff8e8] to-[#fffdf6]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* ── PAGE HEADER ── */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-300 shadow-lg shadow-yellow-200">
              <Refrigerator className="h-7 w-7 text-stone-800" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-stone-800">My Pantry</h1>
              <p className="text-sm text-stone-500">
                Manage your ingredients &amp; track your stock
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-full bg-yellow-300 px-6 py-3 text-sm font-black text-stone-800 shadow-lg shadow-yellow-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-400 hover:shadow-xl hover:shadow-yellow-300/50"
          >
            <Plus className="h-4 w-4" />
            Add to Pantry
          </button>
        </div>

        {/* ── UPGRADE BANNER (free users only) ── */}
        {pantryData && !isPro && (
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 to-amber-50 px-6 py-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-amber-600" />
              <p className="text-sm font-semibold text-stone-700">
                Upgrade to Pro for unlimited AI pantry scans
              </p>
            </div>
            <button
              onClick={() => setIsPricingOpen(true)}
              className="flex items-center gap-1.5 rounded-full bg-yellow-300 px-4 py-2 text-xs font-black text-stone-800 shadow-sm transition-all hover:bg-yellow-400"
            >
              <Crown className="h-3.5 w-3.5" />
              Upgrade
            </button>
          </div>
        )}

        {/* ── LOADING SKELETONS ── */}
        {pantryLoading && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl border border-yellow-100 bg-white shadow-sm"
              />
            ))}
          </div>
        )}

        {/* ── PANTRY ITEMS GRID ── */}
        {!pantryLoading && items.length > 0 && (
          <div className="mt-8">
            <p className="mb-4 text-sm font-semibold text-stone-500">
              {items.length} ingredient{items.length !== 1 ? "s" : ""} in stock
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="group relative rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm transition-all duration-200 hover:border-yellow-200 hover:shadow-md hover:shadow-yellow-100/50"
                >
                  {editingId === item.id ? (
                    /* EDIT MODE */
                    <div className="space-y-2">
                      <input
                        value={editValues.name}
                        onChange={(e) =>
                          setEditValues((p) => ({ ...p, name: e.target.value }))
                        }
                        className="w-full rounded-xl border border-yellow-200 bg-yellow-50 px-3 py-2 text-sm font-bold text-stone-800 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
                        placeholder="Ingredient name"
                      />
                      <input
                        value={editValues.quantity}
                        onChange={(e) =>
                          setEditValues((p) => ({
                            ...p,
                            quantity: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-yellow-200 bg-yellow-50 px-3 py-2 text-sm text-stone-600 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
                        placeholder="Quantity"
                      />
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => handleUpdate(item.documentId || item.id)}
                          disabled={updateLoading}
                          className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-yellow-300 py-2 text-xs font-bold text-stone-800 transition-all hover:bg-yellow-400 disabled:opacity-50"
                        >
                          {updateLoading ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Check className="h-3.5 w-3.5" />
                          )}
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-stone-200 py-2 text-xs font-bold text-stone-600 transition-all hover:bg-stone-50"
                        >
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* VIEW MODE */
                    <>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          {/* Initials avatar */}
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-sm font-black text-amber-700">
                            {item.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-stone-800">{item.name}</p>
                            <p className="text-sm text-stone-500">{item.quantity}</p>
                          </div>
                        </div>

                        {/* Action buttons — visible on hover */}
                        <div className="flex gap-1 opacity-0 transition-all group-hover:opacity-100">
                          <button
                            onClick={() => startEdit(item)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-stone-400 transition-all hover:bg-yellow-100 hover:text-stone-700"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.documentId || item.id)}
                            disabled={deleteLoading}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-stone-400 transition-all hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
                          >
                            {deleteLoading ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {item.createdAt && (
                        <p className="mt-3 text-xs text-stone-400">
                          Added{" "}
                          {new Date(item.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── EMPTY STATE ── */}
        {!pantryLoading && items.length === 0 && (
          <div className="mt-20 flex flex-col items-center justify-center gap-6 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-yellow-100 shadow-lg shadow-yellow-100">
              <Package className="h-12 w-12 text-amber-600" />
            </div>
            <div>
              <h3 className="text-xl font-black text-stone-800">
                Your pantry is empty
              </h3>
              <p className="mt-2 max-w-sm text-stone-500">
                Start by adding ingredients manually or scan your fridge with AI
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-full bg-yellow-300 px-8 py-4 font-black text-stone-800 shadow-lg shadow-yellow-200 transition-all hover:-translate-y-0.5 hover:bg-yellow-400"
            >
              <Plus className="h-5 w-5" />
              Add Your First Ingredient
            </button>
          </div>
        )}

        {/* ── QUICK ACTION CARD — Find Recipes ── */}
        {!pantryLoading && items.length > 0 && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-yellow-200 bg-gradient-to-br from-yellow-300 to-amber-300 p-8 shadow-xl shadow-yellow-200/50">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/30 backdrop-blur-sm">
                  <ChefHat className="h-6 w-6 text-stone-800" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-stone-800">
                    What Can I Cook?
                  </h3>
                  <p className="text-sm text-stone-700">
                    Get AI-powered recipe suggestions from your{" "}
                    {items.length} ingredient{items.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <Link
                href="/recipes"
                className="flex items-center gap-2 rounded-full bg-stone-800 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-stone-700"
              >
                <Sparkles className="h-4 w-4" />
                Find Recipes
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* ── MODALS ── */}
      <AddToPantryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchPantry}
      />
      <PricingModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
        subscriptionTier={isPro ? "pro" : "free"}
      />
    </div>
  );
};

export default PantryPage;
