import React from 'react'


interface SingleNotesProps {
   params: Promise<{
    singleNotes: string
   }>
}

const SingleNotes:React.FC<SingleNotesProps> =  async ({params}) => {
  const { singleNotes } = await params
  console.log("🚀 ~ page.tsx:12 ~ singleNotes:", singleNotes);
  return (
    <div>SingleNotes {singleNotes} </div>
  )
}

export default SingleNotes