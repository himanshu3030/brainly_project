import { Button } from "./Button"
import { Input } from "./Input"
import { Crossicon } from "../../icons/Crossicon"
import { useState } from "react"
import axios from "axios"



interface CreateContentModalProps {
  open?: boolean,
  onClose?: () => void
}

export function CreateContentModel(props: CreateContentModalProps) {

  const[link, setlink] = useState('')
  const[title, settitle] = useState('')
  const[source, setsource] = useState('')

  return (
    <div>
      {props.open && (
        <div>
          <div className="w-screen h-screen flex fixed top-0 left-0 justify-center bg-gray-600/70  backdrop-opacity-10 items-center rounded-md">
            <span className="">
              <div className="flex bg-white p-4 rounded-md justify-center flex-col gap-3 opacity-100 ">
                <div onClick={props.onClose} className='flex justify-end hover:cursor-pointer'>
                  <Crossicon/>
                </div>
                <div className='text-2xl font-bold'>Add New Content</div>

                <Input onChange={(value)=>{
                  setlink(value)
                }} id="link" type="text" placeholder='Enter your link' />
                <Input onChange={(value)=>{
                  settitle(value)
                }} id="title" type="text" placeholder='Enter your title' />
                <Input onChange={(value)=>
                  setsource(value)
                } id="type" type="text" placeholder='e.g. article, twitter, youtube' />

                <Button onClick={()=>{
                  axios.post("http://localhost:3000/api/v1/addcontent",{
                    link,
                    title,
                    source
                  },
                  {
                    headers:{
                       "authorization": `${localStorage.getItem('token')}`
                    }
                  }
                ).then((res)=>{console.log(res.data)})
                // props.onClose
                }
                } variant='primary' text='Add' />

              </div>

            </span>
          </div>
        </div>
      )}
    </div>
  )
}

