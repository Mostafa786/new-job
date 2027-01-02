// 'use client'

// import { useState, useTransition } from "react";
// import JobsContext from "./jobsContext"
// import {Job} from "@/type"
// import { DeleteJobAction } from "@/app/actions/jobs/job.action";

// export default function JobProvider({jobs=[], children} : {jobs:Job[],children:React.ReactNode}){
//     const [jobState,setJobState] = useState<Job[]>(jobs);
//     const [search,setSearch] = useState("");
//     const [radio,setRadio] = useState(0);

//     const titles = [
//         "All",
//         "Full-time",
//         "Part-time",
//         "Remote",
//         "Contract"];

//     const removeJob = (id: string) => {
//         setJobState(prev => prev.filter(job => job.id !== id));
//         // const result = await DeleteJobAction(id);
//         // const result = await DeleteJob(id);
//         // if(!result.success){
//         // }
//         // else{
//     // }
//     };
//     const jobListCards = 
//                         radio === 0 && search === ""?jobState:
//                         radio === 0 && search !== ""?jobState.filter((i)=>i.title.toLowerCase().includes(search.toLowerCase())):
//                         radio !== 0 && search === ""?jobState.filter((i)=> i.workType === titles[radio]):
//                         jobState.filter((i)=> i.workType === titles[radio] && i.title.toLowerCase().includes(search.toLowerCase()));
//     return(
//     <JobsContext.Provider value={{jobs:jobListCards,search,setSearch,radio,setRadio,titles,removeJob}}>
//         {children}
//     </JobsContext.Provider>
//     );
    
// }


'use client'

import { useState, useTransition } from "react";
import JobsContext from "./jobsContext";
import { Job } from "@/type";
import { GetNextJobsAction } from "@/app/actions/jobs/job.action";
import { JobsPaginationResult } from "@/repositories/job.repository";

type Props = {
    jobs: Job[];
    nextCursor: string | null;
    hasMore: boolean;
    children: React.ReactNode;
};

export default function JobProvider({
    jobs = [],
    nextCursor: initialCursor,
    hasMore: initialHasMore,
    children
}: Props) {
    const [jobState, setJobState] = useState<Job[]>(jobs);

    const [nextCursor, setNextCursor] = useState(initialCursor);
    const [hasMore, setHasMore] = useState(initialHasMore);

    const [search, setSearch] = useState("");
    const [radio, setRadio] = useState(0);

    const [isLoading, startTransition] = useTransition();

    const titles = [
        "All",
        "Full-Time",
        "Part-Time",
        "Remote",
        "Contract"
    ];

    const removeJob = (id: string) => {
        setJobState(prev => prev.filter(job => job.id !== id));
    };

    const loadMore = () => {
        if (!hasMore || isLoading || !nextCursor) return;

        startTransition(async () => {
            const result = await GetNextJobsAction(nextCursor);

            if (!result.success) return;

        const { jobs: newJobs, nextCursor: newCursor, hasMore: more } = result.data as JobsPaginationResult;
            setJobState(prev => [
                ...prev,
                ...newJobs.filter(
                    newJob => !prev.some(job => job.id === newJob.id)
                )
            ]);

            setNextCursor(newCursor);
            setHasMore(more);
        });
    };

    const jobListCards =
        radio === 0 && search === ""
            ? jobState
            : radio === 0 && search !== ""
                ? jobState.filter(i =>
                    i.title.toLowerCase().includes(search.toLowerCase())
                )
                : radio !== 0 && search === ""
                    ? jobState.filter(i => i.workType === titles[radio])
                    : jobState.filter(i =>
                        i.workType === titles[radio] &&
                        i.title.toLowerCase().includes(search.toLowerCase())
                    );

        // console.log("==========================\n\n",jobListCards,"\n\n=============================");

    return (
        <JobsContext.Provider value={{
            jobs:jobListCards,
            search,
            setSearch,
            radio,
            setRadio,
            titles,
            removeJob,
            loadMore,
            hasMore,
            isLoading
        }}>
            {children}
        </JobsContext.Provider>
    );
}
