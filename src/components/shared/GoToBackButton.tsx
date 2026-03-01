import { useRouter } from 'next/navigation'
import React from 'react'

const GoToBackButton = () => {
    const router=useRouter();
  return (
    <button
        onClick={() => router.back()}
        className="text-sm text-gray-400 hover:underline"
      >
        ← Go Back
      </button>
  )
}

export default GoToBackButton
