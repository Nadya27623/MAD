import { useState,useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Admin(){
  const [data,setData]=useState([])
  const [tracking,setTracking]=useState('')
  const [status,setStatus]=useState('')

  const getData = async ()=>{
    const { data } = await supabase.from('deliveries').select('*')
    setData(data)
  }

  useEffect(()=>{ getData() },[])

  const add = async ()=>{
    await supabase.from('deliveries')
      .insert([{ tracking_number:tracking, status }])
    getData()
  }

  return (
    <div className="p-4">
      <input onChange={e=>setTracking(e.target.value)} placeholder="resi"/>
      <input onChange={e=>setStatus(e.target.value)} placeholder="status"/>
      <button onClick={add}>Tambah</button>

      {data.map(d=>(
        <p key={d.id}>{d.tracking_number} - {d.status}</p>
      ))}
    </div>
  )
}