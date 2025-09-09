import React from 'react'

const LogoHeader = () => {
  return (
    <div>
        <div>
           <a
            href="#"
            className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white"
          >
            <img
              className="w-8 h-8 mr-2"
              src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
              alt="logo"
            />
            Rentals
          </a>
         </div>
    </div>
  )
}

export default LogoHeader
