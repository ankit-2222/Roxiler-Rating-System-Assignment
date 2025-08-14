import React from 'react'

export default function RatingStars({ value=0, onChange }){
  const stars = [1,2,3,4,5];
  return (
    <div className="rating">
      {stars.map(s => (
        <span key={s} className={['star', (value>=s)?'':'inactive'].join(' ')} onClick={()=>onChange?.(s)}>
          ★
        </span>
      ))}
      <span>{value ? value.toFixed?.(1) || value : ''}</span>
    </div>
  )
}
