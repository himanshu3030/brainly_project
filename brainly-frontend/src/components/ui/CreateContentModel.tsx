import { Button } from "./Button"
import { Input } from "./Input"
import { Shareicon } from "../../icons/Shareicon"


interface CreateContentModalProps {
  open?: boolean,
  onClose?: () => void
}

export function CreateContentModel(props: CreateContentModalProps) {
  return (
    <div>
      {props.open && (
        <div>
          <div className="w-screen h-screen flex fixed top-0 left-0 justify-center bg-gray-600/70  backdrop-opacity-10 items-center rounded-md">
            <span className="">
              <div className="flex bg-white p-4 rounded-md justify-center flex-col gap-3 opacity-100 ">
                <div onClick={props.onClose} className='flex justify-end hover:cursor-pointer'>
                  <Shareicon/>
                </div>
                <div className='text-2xl font-bold'>Add New Content</div>

                <Input id="link" type="text" placeholder='Enter your link' />
                <Input id="title" type="text" placeholder='Enter your title' />
                <Input id="type" type="text" placeholder='e.g. article, twitter, youtube' />

                <Button variant='primary' text='Add' />

              </div>

            </span>
          </div>
        </div>
      )}
    </div>
  )
}

