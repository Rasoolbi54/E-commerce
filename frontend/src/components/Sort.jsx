import React from 'react'

function Sort({sortOption , onSortChange}) {
  return (
    <div>
      <select className='px-3 py-2 border-1 border-gray-300  text-sm '
      value={sortOption}
      onChange={(e)=> onSortChange(e.target.value)}
      
      >
        <option value="bestseller">Best Selling</option>
        <option value="low-high">Price Low to High</option>
        <option value="high-low">Price High to Low</option>
        <option value="latest">Latest New</option>
      </select>
    </div>
  )
}

export default Sort
