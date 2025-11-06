import { Shareicon } from "../../icons/Shareicon"

export interface CardProps {
    title: string,
    link: string,
    type: "twitter" | "youtube"
}

export const Card = (props: CardProps) => {
    return (
        <div>
            {/* Card component */}
            <div className="bg-white border-2 border-gray-300 max-w-80 rounded-md p-3 flex flex-col gap-5 m-5 min-h-48">
                {/* Card Navbar */}
                <div className="flex justify-between ">
                    <div className='flex justify-center items-center gap-2'>
                        <Shareicon />
                        {/* {props.title} */}
                        <div>Project</div>
                    </div>
                    <div className="flex justify-center items-center gap-2">
                        <Shareicon />
                        <Shareicon />
                    </div>
                </div >
                {/* Card Content */}
                <div className="">

                    {props.type === "youtube" && (<iframe className="w-full rounded-md" src={props.link.replace('watch?v=', 'embed/')}
                     title="YouTube video player" 
                     frameBorder="0" 
                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" 
                     allowFullScreen></iframe>)}

                    {props.type === "twitter" && (<div><blockquote className="twitter-tweet"><a href={props.link.replace("x.com", "twitter.com")}></a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charSet="utf-8"></script></div>)}

                </div>
    
            </div>
        </div>
    )
}