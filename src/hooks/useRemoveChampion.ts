import { useQueryClient, useMutation } from "@tanstack/react-query";

export const useRemoveChampion = () => {
    
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async (championName: string) => {
        queryClient.setQueriesData(
    { queryKey: ["champion-suggestions"], exact: false }, 
    (oldData: any) => {
      if (!oldData) return [];
      return oldData.filter((champion: any) => champion.name !== championName);
    }
  );
}
    })
}
