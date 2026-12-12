"use client";

import React, { useState } from "react";
import { X, Trash2, Check } from "lucide-react";
import { useStore } from "@/store/useStore";

export function BagDrawer() {
  const isBagOpen = useStore((s) => s.isBagOpen);
  const setBagOpen = useStore((s) => s.setBagOpen);
  const bag = useStore((s) => s.bag);
  const removeFromBag = useStore((s) => s.removeFromBag);
  const clearBag = useStore((s) => s.clearBag);
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isBagOpen) return null;

  const subtotal = bag.reduce((sum, item) => {
    const unit =
      item.size === "50ml"
        ? item.fragrance.price50ml
        : item.fragrance.price100ml;
    return sum + unit * item.quantity;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#f6f0ea] text-[#2b1416] h-full flex flex-col justify-between p-6 md:p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#2b1416]/15 pb-4">
          <div>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#6e1a1e] font-semibold">
              ÉCORCE ATELIER
            </span>
            <h3 className="font-serif-display italic text-2xl">Your Bag</h3>
          </div>
          <button
            onClick={() => {
              setBagOpen(false);
              setCheckedOut(false);
            }}
            className="w-9 h-9 rounded-full border border-[#2b1416]/20 flex items-center justify-center hover:bg-[#6e1a1e] hover:text-[#eee4da] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-12 h-12 rounded-full bg-[#6e1a1e] text-[#eee4da] flex items-center justify-center mb-4">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-serif-display italic text-2xl mb-2">
                Merci — Order Noted
              </h4>
              <p className="text-sm text-[#2b1416]/70">
                This is a UI showcase with dummy commerce. No payment was
                processed.
              </p>
            </div>
          ) : bag.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-[#2b1416]/60">
              <p className="font-serif-display italic text-xl mb-1">
                Your bag is empty
              </p>
              <p className="text-xs tracking-wider uppercase">
                Select an extrait from the collection
              </p>
            </div>
          ) : (
            bag.map((item) => {
              const price =
                item.size === "50ml"
                  ? item.fragrance.price50ml
                  : item.fragrance.price100ml;
              return (
                <div
                  key={`${item.fragrance.id}-${item.size}`}
                  className="flex items-center justify-between border border-[#2b1416]/12 rounded-xl p-4 bg-[#eee4da]/50"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-10 h-12 rounded-md border border-[#2b1416]/15 flex items-center justify-center text-[10px] font-mono"
                      style={{ backgroundColor: item.fragrance.liquidColor }}
                    >
                      <span className="bg-[#f6f0ea]/85 px-1 rounded text-[#2b1416]">
                        {item.fragrance.number}
                      </span>
                    </div>
                    <div>
                      <p className="font-serif-display text-lg">
                        {item.fragrance.name}
                      </p>
                      <p className="text-[11px] tracking-wider uppercase text-[#2b1416]/60">
                        {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-sm">
                      € {price * item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        removeFromBag(item.fragrance.id, item.size)
                      }
                      className="text-[#2b1416]/45 hover:text-[#b3261e] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {bag.length > 0 && !checkedOut && (
          <div className="border-t border-[#2b1416]/15 pt-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="uppercase tracking-widest text-xs text-[#2b1416]/65">
                Subtotal
              </span>
              <span className="font-serif-display text-xl">€ {subtotal}</span>
            </div>
            <button
              onClick={() => {
                setCheckedOut(true);
                clearBag();
              }}
              className="w-full py-3.5 rounded-full bg-[#6e1a1e] text-[#eee4da] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#b3261e] transition-colors cursor-pointer"
            >
              Complete Dummy Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
