import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60, // 1분 뒤 리페칭? 리ㄴ더링?
            refetchOnWindowFocus: false
        }
    }
})