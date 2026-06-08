"use client";

import type { AddressResponse } from "@frontend/lib/api/types";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

type SavedAddressesProps = {
  addresses: AddressResponse[];
};

export function SavedAddresses({ addresses }: SavedAddressesProps) {
  return (
    <div className="space-y-8 lg:col-span-12 xl:col-span-4">
      <div className="relative rounded-xl border border-outline-variant/30 bg-surface-container p-8">
        <h3 className="mb-6 text-headline-md font-semibold text-on-surface">
          العناوين المحفوظة
        </h3>
        <div className="space-y-4">
          {addresses.length === 0 ? (
            <p className="text-body-sm text-on-surface-variant">
              لا توجد عناوين محفوظة.
            </p>
          ) : (
            addresses.map((address) => (
              <div
                key={address.id}
                className={cn(
                  "rounded-lg p-4",
                  address.isDefault
                    ? "relative border border-primary/20 bg-surface-container-highest"
                    : "cursor-pointer border border-outline-variant/30 transition-colors hover:border-primary/50"
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <MaterialIcon
                      name={address.icon}
                      className={
                        address.isDefault
                          ? "text-primary"
                          : "text-on-surface-variant"
                      }
                    />
                    <div>
                      <p className="text-body-sm font-bold text-on-surface">
                        {address.label}
                      </p>
                      <p className="text-body-sm leading-relaxed text-on-surface-variant">
                        {address.lines.map((line, i) => (
                          <span key={line}>
                            {line}
                            {i < address.lines.length - 1 && <br />}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                  {address.isDefault && (
                    <MaterialIcon
                      name="check_circle"
                      filled
                      className="text-[20px] text-primary"
                    />
                  )}
                </div>
              </div>
            ))
          )}
        </div>
        <button
          type="button"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-outline-variant/50 py-4 text-on-surface-variant transition-all hover:border-primary/50 hover:text-primary"
        >
          <MaterialIcon name="add_location" />
          <span className="text-body-sm">إضافة عنوان جديد</span>
        </button>
      </div>
    </div>
  );
}
