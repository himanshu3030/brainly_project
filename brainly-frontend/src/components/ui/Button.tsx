import type { ReactElement } from "react"


export interface ButtonProps {
    variant : "primary" | "secondary",
    text : string,
    startIcon? : ReactElement,
    onClick?: () => void,
    loading?: boolean
}

const variantClasses = {
    "primary" : "bg-[#5045e4] text-white",
    "secondary": "bg-[#e0e7ff] text-[#463dbd]"
}

const defaultStyle = "flex px-4 py-2 justify-center items-center gap-2 rounded-md hover:cursor-pointer"


export const Button = (props : ButtonProps) =>{

    return (
        <button onClick={props.onClick} className={` ${variantClasses[props.variant]} ${defaultStyle} disabled=${props.loading}`}
        > <div >
            {props.startIcon}
        </div>
            {props.text} </button>
        // <button className="m-3 flex px-4 py-2 justify-center font-light items-center gap-2 rounded-md  bg-[#5045e4] text-white"><div>+</div> Add content</button>
    )

}




// import type { ReactElement } from "react"


// export interface ButtonProps {
//     variant : "primary" | "secondary",
//     text : string,
//     startIcon? : ReactElement,
//     onClick?: () => void,
//     loading?: boolean
// }

// const variantClasses = {
//     "primary" : "bg-[#5045e4] text-white",
//     "secondary": "bg-[#e0e7ff] text-[#463dbd]"
// }

// const defaultStyle = "flex px-4 py-2 justify-center items-center gap-2 rounded-md hover:cursor-pointer"


// export const Button = (props : ButtonProps) =>{

//     return (
//         <button onClick={props.onClick} className={` ${variantClasses[props.variant]} ${defaultStyle} disabled=${props.loading}`}
//         > <div >
//             {props.startIcon}
//         </div>
//             {props.text} </button>
//         // <button className="m-3 flex px-4 py-2 justify-center font-light items-center gap-2 rounded-md  bg-[#5045e4] text-white"><div>+</div> Add content</button>
//     )

// }

