"use client"
import { useState } from 'react'

export default function Contact(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [message,setMessage] = useState('')
  const [loading,setLoading] = useState(false)

  async function handleSubmit(e){
    e.preventDefault()
    setLoading(true)
    try{
      const res = await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,message})})
      const json = await res.json()
      if(json.ok){
        alert('Message sent — check server console for data.')
        setName(''); setEmail(''); setMessage('')
      } else {
        alert('Submission failed')
      }
    }catch(err){
      alert('Error sending form')
    }finally{setLoading(false)}
  }

  return (
    <section>
      <h1>Contact</h1>
      <p className="muted">Send feedback or recipe requests — submissions are logged server-side.</p>

      <form onSubmit={handleSubmit} style={{maxWidth:640}}>
        <div className="form-row">
          <label>Name</label>
          <input value={name} onChange={(e)=>setName(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Message</label>
          <textarea rows={6} value={message} onChange={(e)=>setMessage(e.target.value)} required />
        </div>
        <div>
          <button type="submit" disabled={loading}>{loading? 'Sending...' : 'Send'}</button>
        </div>
      </form>
    </section>
  )
}
