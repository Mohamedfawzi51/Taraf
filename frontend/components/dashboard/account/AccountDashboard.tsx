"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@frontend/contexts/AuthProvider";
import { LoginForm } from "@frontend/components/auth/LoginForm";
import { AccountOrdersTable } from "@frontend/components/dashboard/account/AccountOrdersTable";
import { MembershipCard } from "@frontend/components/dashboard/account/MembershipCard";
import { ProfileCard } from "@frontend/components/dashboard/account/ProfileCard";
import { SavedAddresses } from "@frontend/components/dashboard/account/SavedAddresses";
import { fetchProfile, fetchOrders, fetchAddresses } from "@frontend/lib/api/auth";
import type { AddressResponse, OrderListItem, ProfileResponse } from "@frontend/lib/api/types";

export function AccountDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [orders, setOrders] = useState<OrderListItem[]>([]);
  const [addresses, setAddresses] = useState<AddressResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    Promise.all([fetchProfile(), fetchOrders(), fetchAddresses()])
      .then(([profileData, ordersRes, addressData]) => {
        setProfile(profileData);
        setOrders(ordersRes.data);
        setAddresses(addressData);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading) {
    return (
      <div className="py-16 text-center text-on-surface-variant">
        جاري التحميل...
      </div>
    );
  }

  if (!user) {
    return <LoginForm title="تسجيل الدخول إلى حسابك" />;
  }

  if (loading || !profile) {
    return (
      <div className="py-16 text-center text-on-surface-variant">
        جاري تحميل بيانات الحساب...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <MembershipCard profile={profile} />
      <ProfileCard profile={profile} />
      <AccountOrdersTable orders={orders} />
      <SavedAddresses addresses={addresses} />
    </div>
  );
}
