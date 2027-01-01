import {createContext , useContext} from "react"
import {Job} from "@/type/Jobs"

type JobsContextType = {
    search:string;
    setSearch:(search:string) => void;
    radio:number;
    setRadio:(radio:number) => void;
    jobs:Job[];
    titles:string[];
    removeJob:(id: string) => void;
    loadMore: () => void;
    hasMore: boolean;
    isLoading: boolean;
}

const JobsContext = createContext<JobsContextType>({
    search:"",
    setSearch:() => {},
    radio:0,
    setRadio:()=>{},
    jobs:[],
    titles:[],
    removeJob:()=>{},
    loadMore: () => {},
    hasMore: false,
    isLoading: false,
})

export const useJobs = ()=>{
    return useContext(JobsContext)
}

export default JobsContext;