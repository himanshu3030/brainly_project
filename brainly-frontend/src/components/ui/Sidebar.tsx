import { Documenticon } from "../../icons/Documenticon";
import { Linkicon } from "../../icons/Linksicon";
import { Logoicon } from "../../icons/Logoicon";
import { Twittericon } from "../../icons/Twittericon";
import { Videoicon } from "../../icons/Videoicon";
import {Sidebaritem} from "./Sidebaritem"

export function Sidebar(){
    return(
        <div>
            <div className="bg-white border-r-2 border-gray-300 h-screen min-w-70 absolute p-2">
                <div className="font-bold text-3xl flex gap-2 items-end text-[#5045e4]">
                    <Logoicon/>
                    <div className='text-black'>
                    Second Brain
                    </div>
                    </div>
                    <ul className='flex flex-col gap-7 font-medium m-6 mt-10 '>
                        <Sidebaritem text="Twitter" icon={<Twittericon/>}/>
                        <Sidebaritem text="Youtubes" icon={<Videoicon/>}/>
                        <Sidebaritem text="Links" icon={<Linkicon/>}/>
                        <Sidebaritem text="Documents" icon={<Documenticon/>}/>
                    </ul>
                
            </div>
        </div>
    )
}