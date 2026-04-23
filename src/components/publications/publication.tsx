import { Button } from "antd"
import PublicationDetails from "./publication-child"
import { MoveRight } from "lucide-react"
import { publications } from "./constant"

const Publications = () => {
  return (
    <div className="bg-white">
       <div className="max-w-small-container mx-auto w-full px-2 py-12">
       <h1 className="text-text-black text-[2.2rem] font-medium text-center">Explore themed digital publications</h1>
       <p className="text-text-black text-[1.5rem] text-center w-[60%] mx-auto py-4">Discover essays, research articles, visual artwork, music, and video content that bring the region’s stories to life.</p>


       <div className="publications grid grid-cols-3 gap-6 my-10">
        {
           publications.map((val) =>{
            return <PublicationDetails details={val}  key={val.id}/>
           })
        }
       </div>
            <div className="flex items-end justify-end">
            <Button size="large" className="px-5! border-none!">
            Learn more <MoveRight />
        </Button>
            </div>
       </div>
    </div>
  )
}

export default Publications