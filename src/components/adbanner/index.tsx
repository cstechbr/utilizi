'use client'

// import { useEffect } from 'react'

export default function AdBanner() {
  // useEffect(() => {
  //   try {
  //     (window.adsbygoogle = window.adsbygoogle || []).push({})
  //   } catch (err) {
  //     console.error(err)
  //   }
  // }, [])

  return (
    // <ins
    //   className="adsbygoogle"
    //   style={{ display: 'block' }}
    //   data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    //   data-ad-slot="XXXXXXXXXX"
    //   data-ad-format="auto"
    //   data-full-width-responsive="true"
    // />
    <div className='w-full h-[130px] flex justify-center items-center bg-red-500'>
      <p>AdBanner</p>
    </div>
  )
}