import type { ReactElement } from "react"

interface Sidebaritemprops {
    text: string,
    icon: ReactElement
}

export function Sidebaritem( props: Sidebaritemprops){
    return(
        <div>
            <div className="hover: cursor-pointer flex items-end gap-2">
               <div>
                {props.icon}
               </div>
               {props.text}
            </div>
        </div>
    )
}