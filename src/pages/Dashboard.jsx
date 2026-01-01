import React from 'react'

const Dashboard = () => {
    const menuItems = [
        {
            title: "Add other admins",
            icon: "add-user",
            desc: "Create rich course content and coaching products for your students. When you give them a pricing plan, they’ll appear on your site!"
        },
        {
            title: "Add classes",
            icon: "bank",
            desc: "Create rich course content and coaching products for your students. When you give them a pricing plan, they’ll appear on your site!"
        },
        {
            title: "Add students",
            icon: "teacher",
            desc: "Create rich course content and coaching products for your students. When you give them a pricing plan, they'll appear on your site!"
        }
    ]
    return (
        <section>
            <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
                <symbol id="add-user" fill="none" viewBox="0 0 24 24"><path fill="#13296A" d="M12 2C9.38 2 7.25 4.13 7.25 6.75c0 2.57 2.01 4.65 4.63 4.74.08-.01.16-.01.22 0h.07a4.738 4.738 0 0 0 4.58-4.74C16.75 4.13 14.62 2 12 2ZM17.08 14.15c-2.79-1.86-7.34-1.86-10.15 0-1.27.85-1.97 2-1.97 3.23s.7 2.37 1.96 3.21C8.32 21.53 10.16 22 12 22c1.84 0 3.68-.47 5.08-1.41 1.26-.85 1.96-1.99 1.96-3.23-.01-1.23-.7-2.37-1.96-3.21ZM14 18.13h-1.25v1.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-1.25H10c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1.25v-1.25c0-.41.34-.75.75-.75s.75.34.75.75v1.25H14c.41 0 .75.34.75.75s-.34.75-.75.75Z"/></symbol>
                {/* bank */}
                <symbol id='bank' fill="none" viewBox="0 0 24 24"><path stroke="#13296A" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-width="1.5" d="m12.37 2.15 9 3.6c.35.14.63.56.63.93V10c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1V6.68c0-.37.28-.79.63-.93l9-3.6c.2-.08.54-.08.74 0ZM22 22H2v-3c0-.55.45-1 1-1h18c.55 0 1 .45 1 1v3ZM4 18v-7M8 18v-7M12 18v-7M16 18v-7M20 18v-7M1 22h22"/></symbol>
                {/* teach */}
                <symbol id='teacher' fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.05 2.53 4.03 6.46c-1.93 1.26-1.93 4.08 0 5.34l6.02 3.93c1.08.71 2.86.71 3.94 0l5.99-3.93c1.92-1.26 1.92-4.07 0-5.33l-5.99-3.93c-1.08-.72-2.86-.72-3.94-.01Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m5.63 13.08-.01 4.69c0 1.27.98 2.63 2.18 3.03l3.19 1.06c.55.18 1.46.18 2.02 0l3.19-1.06c1.2-.4 2.18-1.76 2.18-3.03v-4.64M21.4 15V9"/></symbol>
            </svg>
            <div className="text-[#4F4F4F]">
                <header className='-16 mx-auto' style={{ marginBottom: "clamp(1.8rem, 0.136rem + 5.82vw, 4.5rem)" }}>
                    <h2 className='font-semibold text-[#4F4F4F] text-center mb-4 lg:mb-6 ' style={{ fontSize: "clamp(1.2rem, 0.864rem + 2.18vw, 2.5rem)" }}>Welcome to your dashboard, Udemy school</h2>
                    <p className='text-center font-semibold' style={{ fontSize: "clamp(1rem, 0.818rem + 0.91vw, 1.5rem)" }}>Uyo/school/@teachable.com</p>
                </header>
                {/* Menu */}
                <ul className='max-w-3xl mx-auto flex flex-col gap-6 md:gap-9 lg:gap-12'>
                    {menuItems.map((item, id) => (
                        <li className='flex gap-5' key={id}>
                            <button className='w-9 h-9 p-2 flex items-center justify-center rounded-lg bg-[#cfe0fa]'>
                                <svg width="24" height="24">
                                    <use href={`#${item.icon}`} />
                                </svg>
                            </button>
                            <div>
                                <h3 className='text-lg md:text-xl lg:text-2xl font-medium mb-2.5 lg:mb-4'>{item.title}</h3>
                                <p className='max-h-30 overflow-hidden text-sm md:text-base lg:text-xl'>{item.desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Dashboard