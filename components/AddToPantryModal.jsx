"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Camera,
  Upload,
  Plus,
  X,
  RotateCcw,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  scanPantryImage,
  saveToPantry,
  addPantryItemManually,
} from "@/actions/pantry.actions";
import useFetch from "@/hooks/useFetch";
import { toast } from "sonner";

const AddToPantryModal = ({ isOpen, onClose, onSuccess }) => {
  const [activeTab, setActiveTab] = useState("scan");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [scannedIngredients, setScannedIngredients] = useState([]);
  const [scanStage, setScanStage] = useState("upload"); // "upload" | "scanning" | "review"
  const [manualItem, setManualItem] = useState({ name: "", quantity: "" });
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const { loading: scanLoading, fn: doScan } = useFetch(scanPantryImage);
  const { loading: saveLoading, fn: doSave } = useFetch(saveToPantry);
  const { loading: manualLoading, fn: doManual } = useFetch(addPantryItemManually);

  const handleImageSelect = (file) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image must be under 10MB");
      return;
    }
    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
    handleScan(file);
  };

  const handleScan = async (file) => {
    setScanStage("scanning");
    const formData = new FormData();
    formData.append("image", file);
    const result = await doScan(formData);
    if (result?.success) {
      setScannedIngredients(result.ingredients);
      setScanStage("review");
    } else {
      setScanStage("upload");
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleImageSelect(file);
    }
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const removeIngredient = (index) => {
    setScannedIngredients((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveToPantry = async () => {
    if (scannedIngredients.length === 0) {
      toast.error("No ingredients to save");
      return;
    }
    const formData = new FormData();
    formData.append("ingredients", JSON.stringify(scannedIngredients));
    const result = await doSave(formData);
    if (result?.success) {
      toast.success(result.message);
      onSuccess?.();
      handleClose();
    }
  };

  const handleManualAdd = async () => {
    if (!manualItem.name.trim() || !manualItem.quantity.trim()) {
      toast.error("Name and quantity are required");
      return;
    }
    const formData = new FormData();
    formData.append("name", manualItem.name.trim());
    formData.append("quantity", manualItem.quantity.trim());
    const result = await doManual(formData);
    if (result?.success) {
      toast.success(result.message);
      setManualItem({ name: "", quantity: "" });
      onSuccess?.();
    }
  };

  const handleClose = () => {
    setActiveTab("scan");
    setSelectedImage(null);
    setImagePreview(null);
    setScannedIngredients([]);
    setScanStage("upload");
    setManualItem({ name: "", quantity: "" });
    onClose?.();
  };

  const handleScanAgain = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setScannedIngredients([]);
    setScanStage("upload");
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-lg rounded-3xl border border-yellow-100 bg-gradient-to-b from-[#fffdf6] to-white p-0 shadow-2xl shadow-yellow-100/40 overflow-hidden">
        {/* HEADER */}
        <DialogHeader className="px-8 pt-8 pb-0">
          <DialogTitle className="text-2xl font-black text-stone-800">
            Add to Pantry
          </DialogTitle>
          <DialogDescription className="text-sm text-stone-500">
            Scan your pantry with AI or add items manually
          </DialogDescription>
        </DialogHeader>

        {/* TABS */}
        <div className="px-8 pt-5">
          <div className="flex gap-1 rounded-2xl bg-stone-100 p-1">
            <button
              onClick={() => setActiveTab("scan")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all duration-200 ${
                activeTab === "scan"
                  ? "bg-white text-stone-800 shadow-sm"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              <Camera className="h-4 w-4" />
              AI Scan
            </button>
            <button
              onClick={() => setActiveTab("manual")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all duration-200 ${
                activeTab === "manual"
                  ? "bg-white text-stone-800 shadow-sm"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              <Plus className="h-4 w-4" />
              Add Manually
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="px-8 pb-8 pt-5">
          {/* ── AI SCAN TAB ── */}
          {activeTab === "scan" && (
            <div className="space-y-4">
              {/* UPLOAD STATE */}
              {scanStage === "upload" && (
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  className={`flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed py-10 transition-all duration-200 ${
                    isDragging
                      ? "border-yellow-400 bg-yellow-50"
                      : "border-yellow-200 bg-[#fffdf6] hover:border-yellow-300 hover:bg-yellow-50/50"
                  }`}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100">
                    <Camera className="h-8 w-8 text-amber-600" />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-black text-stone-800">
                      Scan Your Pantry
                    </p>
                    <p className="mt-1 text-sm text-stone-500">
                      Take a photo or drag &amp; drop an image of your fridge/pantry
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => cameraInputRef.current?.click()}
                      className="flex items-center gap-2 rounded-full bg-yellow-300 px-5 py-2.5 text-sm font-bold text-stone-800 shadow-sm transition-all hover:bg-yellow-400 hover:shadow-md"
                    >
                      <Camera className="h-4 w-4" />
                      Take Photo
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 rounded-full border-2 border-yellow-200 bg-white px-5 py-2.5 text-sm font-bold text-stone-700 transition-all hover:border-yellow-300 hover:bg-yellow-50"
                    >
                      <Upload className="h-4 w-4" />
                      Browse Files
                    </button>
                  </div>
                  <p className="text-xs text-stone-400">
                    Supports JPG, PNG, WebP • Max 10MB
                  </p>
                </div>
              )}

              {/* SCANNING STATE */}
              {scanStage === "scanning" && (
                <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-yellow-100 bg-[#fffdf6] py-14">
                  {imagePreview && (
                    <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-yellow-100 shadow-sm">
                      <img
                        src={imagePreview}
                        alt="Scanning"
                        className="h-full w-full object-cover opacity-60"
                      />
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-6 w-6 animate-spin text-amber-600" />
                    <div>
                      <p className="font-bold text-stone-800">
                        Analyzing your pantry...
                      </p>
                      <p className="text-xs text-stone-500">
                        AI is identifying ingredients
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-2 w-2 animate-bounce rounded-full bg-yellow-400"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* REVIEW STATE */}
              {scanStage === "review" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-black text-stone-800">
                        Review Detected Items
                      </p>
                      <p className="text-xs text-stone-500">
                        Found {scannedIngredients.length} ingredients
                      </p>
                    </div>
                    <button
                      onClick={handleScanAgain}
                      className="flex items-center gap-1.5 rounded-full border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-600 transition-all hover:border-yellow-300 hover:bg-yellow-50"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Scan Again
                    </button>
                  </div>

                  <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
                    {scannedIngredients.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-2xl border border-yellow-100 bg-white px-4 py-3 shadow-sm"
                      >
                        <div>
                          <p className="text-sm font-bold text-stone-800">
                            {item.name}
                          </p>
                          <p className="text-xs text-stone-500">{item.quantity}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-bold text-green-700">
                            {Math.round(item.confidence * 100)}%
                          </span>
                          <button
                            onClick={() => removeIngredient(idx)}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-stone-400 transition-all hover:bg-red-50 hover:text-red-500"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleSaveToPantry}
                    disabled={saveLoading || scannedIngredients.length === 0}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-yellow-300 py-3.5 text-sm font-black text-stone-800 shadow-lg shadow-yellow-100 transition-all duration-200 hover:bg-yellow-400 hover:shadow-yellow-200 disabled:opacity-50"
                  >
                    {saveLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" />
                    )}
                    Save {scannedIngredients.length} Items to Pantry
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── MANUAL TAB ── */}
          {activeTab === "manual" && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-stone-700">
                  Ingredient Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Chicken breast"
                  value={manualItem.name}
                  onChange={(e) =>
                    setManualItem((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all focus:border-yellow-300 focus:ring-2 focus:ring-yellow-100"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-stone-700">
                  Quantity
                </label>
                <input
                  type="text"
                  placeholder="e.g., 500g, 2 cups, 3 pieces"
                  value={manualItem.quantity}
                  onChange={(e) =>
                    setManualItem((prev) => ({
                      ...prev,
                      quantity: e.target.value,
                    }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && handleManualAdd()}
                  className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all focus:border-yellow-300 focus:ring-2 focus:ring-yellow-100"
                />
              </div>
              <button
                onClick={handleManualAdd}
                disabled={manualLoading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-yellow-300 py-3.5 text-sm font-black text-stone-800 shadow-lg shadow-yellow-100 transition-all duration-200 hover:bg-yellow-400 hover:shadow-yellow-200 disabled:opacity-50"
              >
                {manualLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                Add Item
              </button>
            </div>
          )}
        </div>

        {/* Hidden file inputs */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleImageSelect(e.target.files[0])}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleImageSelect(e.target.files[0])}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AddToPantryModal;
