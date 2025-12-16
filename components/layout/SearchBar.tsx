'use client';
import React from 'react'
import { Input } from "../ui/input"
const SearchBar = () => {
  return (
        <div className='hidden md:flex flex-1 justify-center'>
          <div className='w-full max-w-md'>
            <Input type='text' placeholder='Search your notes' />
          </div>
        </div>
  )
}

export default SearchBar