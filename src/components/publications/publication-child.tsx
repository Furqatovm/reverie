import type { PublicationType } from "./constant"

const PublicationDetails = ({details}: {details: PublicationType}  ) => {
    return (
      <div className="w-full bg-white transition-all duration-300">
        
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl mb-6 shadow-sm">
          <img 
            src={details.image} 
            alt="Islamic geometric tile patterns in Uzbekistan"
            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
          />
        </div>
  
        <div className="px-1 flex flex-col gap-3">
          
          <h2 className="text-[1.2rem] md:text-[1.2rem] font-bold leading-tight text-text-black tracking-tight">
            {details.title}
          </h2>
  
          {/* 2.3 Tavsif matni */}
          <p className="text-[12px] md:text-[14px] text-gray-700 font-normal leading-relaxed">
            {details.short_description}
          </p>
  
        </div>
  
      </div>
    )
  }
  
  export default PublicationDetails