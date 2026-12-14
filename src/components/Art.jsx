import { useState } from 'react'
export default function Art({ src, alt, className = '' }) {
  const [missing, setMissing] = useState(false)
  return (
    <div className={`art ${className}`}>
      {missing
        ? <span role="img" aria-label={`${alt} (image not added)`}>{src.split('/').pop()}</span>
        : <img src={src} alt={alt} onError={() => setMissing(true)} />}
    </div>
  )
}
