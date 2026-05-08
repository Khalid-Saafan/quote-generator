import { useQuery } from "@tanstack/react-query";
import { getQuote as getQuoteApi } from "../../services/apiQuote";
import { DIALY_QUOTE_TIMER } from "../../utils/constants";

export function useDailyQuote() {
  const { data: quote, isLoading } = useQuery({
    queryKey: ["daily-quote"],
    queryFn: getQuoteApi,
    refetchInterval: DIALY_QUOTE_TIMER,
    refetchOnWindowFocus: false,
    staleTime: DIALY_QUOTE_TIMER,
  });

  return { quote, isLoading };
}
