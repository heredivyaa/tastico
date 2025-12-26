import { useQuery } from "@tanstack/react-query";
import { partnerService } from "@/services/partner.service";

export const useMonthlyJobs = (year: number) => {
  return useQuery({
    queryKey: ["partner-monthly-jobs", year],
    queryFn: async () => {
      const res = await partnerService.getMonthlyJobs(year);
      return res.data.bookings;
    },
  });
};
