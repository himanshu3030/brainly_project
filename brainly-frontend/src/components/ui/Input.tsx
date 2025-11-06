
interface Inputprops{
    type: string,
    placeholder: string,
    id: string,
    onClick?: ()=>void
}

export function Input( props:Inputprops){
    return(

        <input id={props.id} className='p-2 border-2 border-gray-300 rounded-md' 
        type={props.type} 
        placeholder={props.placeholder} 
        />

    )
}