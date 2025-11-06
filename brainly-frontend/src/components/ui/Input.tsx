
interface Inputprops{
    type: string,
    placeholder: string,
    id: string,
    onChange?: (value: string)=>void,
}

export function Input( props:Inputprops){
    return(

        <input onChange={(e)=>{
            console.log("inputvalue is ", e.target.value)
            props.onChange?.(e.target.value)}
        }
         id={props.id} className='p-2 border-2 border-gray-300 rounded-md' 
        type={props.type} 
        placeholder={props.placeholder} 
        />

    )
}