export async function POST(request){
  try{
    const body = await request.json()
    console.log('Contact form submission:', body)
    return new Response(JSON.stringify({ok:true}),{status:200,headers:{'Content-Type':'application/json'}})
  }catch(err){
    console.error('Failed to parse contact submission',err)
    return new Response(JSON.stringify({ok:false}),{status:400,headers:{'Content-Type':'application/json'}})
  }
}
