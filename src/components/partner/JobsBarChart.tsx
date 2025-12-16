"use client";

import React, { useEffect, useState } from "react";
import { partnerService } from "@/services/partner.service";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function JobsBarChart() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await partnerService.getMonthlyJobs();
        const payload = res.data ?? res;
        const jobs = payload.jobs ?? payload;
        if (!mounted) return;
        // expected jobs: [{ month: 'Jan', total: 12, completed: 9 }, ...]
        setData(jobs);
      } catch (e) {
        console.error(e);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  return (
    <div style={{ height: 260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="total" name="Total" fill="#8884d8" />
          <Bar dataKey="completed" name="Completed" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
