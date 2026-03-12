"use client"
import { Button } from '@/components/ui/button'
import React from 'react'

export default function error({error,reset}) {
  return (
    <div className='container mx-auto mt-48'>
        <h2>{error.message}</h2>
        <Button onClick={reset}>try again</Button>
    </div>
  )
}
