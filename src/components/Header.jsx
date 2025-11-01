import React from 'react'

const Header = () => {
  return (
    <header className='sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur'>
        <div className='mx-auto max-w-6xl px-4 py-4'>
            <div className='flex items-center justify-between'>
                <h1>Users</h1>
                <button className="btn btn-primary">+ Add user</button>
            </div>
        </div>
    </header>
  )
}

export default Header
