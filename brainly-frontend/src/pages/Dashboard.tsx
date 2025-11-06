// import './App.css'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Shareicon } from '../icons/Shareicon'
import { CreateContentModel } from '../components/ui/CreateContentModel'
import { useState } from 'react'
import { Sidebar } from '../components/ui/Sidebar'

function Dashboard() {
  const [open, setopen] = useState(false);

  return (
    <div className='bg-gray-100 w-screen h-screen'>
      <Sidebar />
      <div className="p-4 ml-70">

        <CreateContentModel open={open} onClose={() => setopen(false)} />

        <div className="flex justify-end gap-2">

          <Button variant="primary" text="Add Content" startIcon={<Shareicon />} onClick={() => setopen(true)} />
          <Button variant="secondary" text="Add Content" />
        </div>
        <div className='flex'>
          <Card title='youtube' link='https://www.youtube.com/watch?v=ma7XMcvq8rI' type='youtube' />
          <Card title='twitter' link='https://x.com/learnrony/status/1963991577992352129' type='twitter' />
          <Card title='twitter' link='https://x.com/learnrony/status/1963991577992352129' type='twitter' />
          <Card title='twitter' link='https://x.com/learnrony/status/1963991577992352129' type='twitter' />
        </div>

      </div>
    </div>
  )
}


export default Dashboard