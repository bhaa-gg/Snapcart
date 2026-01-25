import { useQuery } from "@tanstack/react-query"
import { getCart } from "./cartQueries"




export const useCart = () => {
    return useQuery({
        queryKey: ['cart'],
        queryFn: getCart,
    })
}