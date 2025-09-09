import React from 'react'

const BoxHeading = ({message}) => {
  return (
    <div>
       <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                {message}
              </h1>
    </div>
  )
}

export default BoxHeading
