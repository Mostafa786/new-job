import GlassCard from "@/components/ui/glass-card";
// import image from "@/images/undraw_morning-work_v5jo.svg"
import Link from "next/link";
import { Users, Briefcase , BarChart4Icon, UsersRoundCollaborationIcon}
from "lucide-react";
export default function DashBoard(){
    const cardsDetails = [
        {
            icon: Users,
            cardTitle:"Users Applications",
            staticties:300
        },
        {
            icon: Briefcase,
            cardTitle:"Job offers",
            staticties:20
        },
        {
            icon: BarChart4Icon,
            cardTitle:"Confirmed Applications",
            staticties:50
        },
        {
            icon: UsersRoundCollaborationIcon,
            cardTitle:"Today Interviews",
            staticties:10
        },
    ];
    const candidatesDetails = [
        {
            id:1,
            firstName:"Sara",
            lastName:"Chen",
            postiton:"Senior AI Engineer",
            presentDate:"15/1/2024",
            status:"Submitted"
        },
        {
            id:2,
            firstName:"Marcus",
            lastName:"Johnson",
            postiton:"Full Stack Developer",
            presentDate:"14/1/2024",
            status:"Under Review"
        },
        {
            id:3,
            firstName:"Emily",
            lastName:"Rodriguez",
            postiton:"Product Designer",
            presentDate:"12/1/2024",
            status:"Rejected"
        },
        {
            id:4,
            firstName:"James",
            lastName:"Cum",
            postiton:"Senior AI Engineer",
            presentDate:"15/1/2024",
            status:"Shortlisted"
        },
        {
            id:5,
            firstName:"James2",
            lastName:"Cum2",
            postiton:"Senior AI Engineer",
            presentDate:"15/1/2024",
            status:"Shortlisted"
        },
    ];
    return(
        <div>
            <GlassCard className="m-4">
            <div className="flex p-5">
                <div className="flex-4">
                    <h2 className="section-title mb-[1vh] line-clamp-2">Your leadership it's starts from here ... Job hunting start from you</h2>
                    <p className="body-text line-clamp-4">Build the skills employers notice, explore opportunities that match your goals, and take the lead in your career today, because your next opportunity begins with your decision.</p>
                </div>
                <div className={"bg-[url(/images/undraw_morning-work_v5jo.svg)] bg-contain bg-no-repeat max-lg:hidden flex-1 bg-right"}>
            </div>
            </div>
            </GlassCard>

            <div className="mx-4 grid 
            md:grid-cols-4
            2xs:grid-cols-2
            max-2xs:grid-cols-1
  gap-5">
                {/* grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))]  */}
                {cardsDetails.map((cardDetails)=>{
                    const cardFirstLineName = cardDetails.cardTitle.split(" ",1);
                    const cardLastLineName = cardDetails.cardTitle.slice(cardDetails.cardTitle.indexOf(" ",1));
                    const Icon = cardDetails.icon;
                    return (<GlassCard key={cardDetails.cardTitle} className="p-2 min-w-0 h-full">
                    <div className=" h-full flex items-center ">
                        <div className="rounded-full w-fit h-fit p-2"><Icon size="clamp(1rem, 3vw, 2rem)"/></div>
                        <div className="mx-2 h-full">
                        <h3 className={"section-title"}>{cardDetails.staticties}</h3>
                        <p className={"body-text"}>{cardDetails.cardTitle}
                            {/* <span className="block">{cardFirstLineName}</span>
                            <span className="block">{cardLastLineName}</span> */}
                            {/* {cardDetails.cardTitle} */}
                            </p>
                        </div>
                    </div>
                    </GlassCard>);}
                )} 
            </div>
            <GlassCard className="mx-4 px-5 py-3 my-5">
                <h3 className="page-title mb-5">Recent Candidates</h3>
                <div>
                    {candidatesDetails.map((candidateDetails,index)=>{
                        const nameAbbreviation = candidateDetails.firstName[0]+candidateDetails.lastName[0];
                        const fullName = `${candidateDetails.firstName} ${candidateDetails.lastName}`;
                    return(
                    <div key={candidateDetails.id}>
                        <Link href={`/dashboard/applications/${candidateDetails.id}/review/`} className="flex justify-between my-5 max-xs:justify-center max-xs:flex-col">
                        <div className="flex items-center xs:gap-3 max-xs:flex-col">
                            <div className="
                        rounded-full
                        aspect-square
                        w-[clamp(2rem,4vw,3rem)]
                        shrink-0
                        bg-primary/20
                        flex items-center justify-center
                        text-[clamp(0.7rem,1.2vw,1.1rem)]
                        font-semibold
                        ">{nameAbbreviation}</div>
                        <div>
                            <p className="max-2xs:hidden line-clamp-1 break-all sm:w-60 max-xs:text-center subsection-title">
                    {fullName}
                            </p>
                            <span className="2xs:hidden text-center break-all block subsection-title" >{candidateDetails.firstName} </span>
                            <span className="2xs:hidden text-center break-all block subsection-title">{candidateDetails.lastName}</span>
                            <p className="body-text line-clamp-1 break-all max-xs:text-center">
                    {candidateDetails.postiton}
                            </p>
                        </div>
                        </div>
                        <div className="flex gap-2 items-center max-sm:flex-col">
                            <p>{candidateDetails.presentDate}</p>
                            <GlassCard className={`px-3 py-1 rounded-md text-center
                                ${candidateDetails.status == "Submitted"?"bg-gray-400/20 border-gray-300/50 text-gray-300":
                                  candidateDetails.status == "Rejected"?"bg-red-400/10 border-red-300/50 text-red-300":
                                  candidateDetails.status == "Under Review"?"bg-yellow-400/20 border-yellow-300/50 text-yellow-300":"bg-teal-400/20 border-teal-300/50 text-teal-300"}`}>
                                {/* <div className={`border px-3 py-1 ${candidateDetails.status == "submitted"?"border-grey-500 text-grey-500":candidateDetails.status == "Rejected"?"border-red-500 text-red-500":candidateDetails.status == "Under Review"?"border-yellow-500 text-yellow-500":"border-green-500 text-green-500"}`}> */}
                                    {candidateDetails.status}
                                    {/* </div> */}
                                    </GlassCard>
                        </div>
                        </Link>
                        {index != candidatesDetails.length-1 && <hr/>}
                    </div>)
                    }) }
                </div>

            </GlassCard>
            {/* </div> */}
            {/* <Link className="bg-blue-500 text-white p-2 m-2 rounded-md hover:bg-blue-600" href={"/dashboard/jobs"}>Jobs</Link> */}
            {/* <Link className="bg-blue-500 text-white p-2 m-2 rounded-md hover:bg-blue-600" href={"/dashboard/applications"}>Application</Link> */}
        </div>
    );
}