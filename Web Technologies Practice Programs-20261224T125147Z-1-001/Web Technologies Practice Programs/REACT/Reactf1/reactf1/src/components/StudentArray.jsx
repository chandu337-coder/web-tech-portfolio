function StudentArray()
{  const students=[
    { id:1,name:'Raj'},
    {id:2,name:'Simran'},
    {id:3, name:'Sanjana'}]
    return(
        <>
          <div>
           <ul>
            {students.map(s=><li key={s.id}>{s.name}</li>)}
           </ul>
          </div>
        </>
    )
}
export default StudentArray