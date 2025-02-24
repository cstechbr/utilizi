'use client'

import Script from 'next/script'
import { useEffect } from 'react'

export default function AdBanner() {
    useEffect(() => {
    try {
        (window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (err) {
        console.error(err)
    }
    }, [])

    return (
    <div>

    {/* <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3689459107369386"
    crossOrigin="anonymous"></Script> */}
<ins 
className="adsbygoogle"
    style={{ display: 'block' }}
    data-ad-client="ca-pub-3689459107369386"
    data-ad-slot="6909562272"
    data-ad-format="auto"
    data-full-width-responsive="true"></ins>
    <Script>
        (adsbygoogle = window.adsbygoogle || []).push({});
    </Script>
    </div>

    // <div className='w-full h-[130px] flex justify-center items-center bg-red-500'>
    //   <p>AdBanner</p>
    // </div>
    )
}