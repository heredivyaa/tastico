"use client";

import React, { useEffect, useState } from "react";
import { partnerService } from "@/services/partner.service";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function EarningsChart() {
  const [data, setData] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await partnerService.getEarnings(6);
        const payload = res.data ?? res;
        const earnings = payload.earnings ?? payload;
        if (!mounted) return;
        // expected earnings: [{ month:'2025-06', amount: 1200}, ...]
        setData(earnings.map((e: any) => ({ name: e.month, amount: e.amount })));
        setTotal(payload.total ?? earnings.reduce((s: number, r: any) => s + (r.amount || 0), 0));
      } catch (e) {
        console.error(e);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  return (
    <div style={{ height: 260 }}>
      <div className="flex justify-between items-center mb-2">
        <div className="text-sm text-gray-500">Total (last 6 months)</div>
        <div className="text-lg font-bold">₹{total}</div>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#800020" strokeWidth={3} dot />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
