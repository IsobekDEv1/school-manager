import { useState } from "react";
import { Link } from "react-router-dom";

const Notification = ({ onClose }) => {
    const [data, setData] = useState([
        {
            id: 1,
            img: "https://logos-world.net/wp-content/uploads/2020/04/Starbucks-Logo.png",
            title: "Starbucks",
            message: "Lorem ipsum dolor sit amet, consectetur...",
            status: "Success",
            time: "12 min ago"
        },
        {
            id: 2,
            img: "https://upload.wikimedia.org/wikipedia/sco/thumb/2/2e/Baskin-Robbins_logo.svg/1200px-Baskin-Robbins_logo.svg.png",
            title: "Baskin Robbins",
            message: "Lorem ipsum dolor sit amet, consectetur...",
            status: "Success",
            time: "2 hours ago"
        },
        {
            id: 3,
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/1200px-McDonald%27s_Golden_Arches.svg.png",
            title: "McDonald's",
            message: "Lorem ipsum dolor sit amet, consectetur...",
            status: "Failed",
            time: "5 hours ago"
        },
        {
            id: 4,
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Pizza_Hut_Logo_blue.svg/1200px-Pizza_Hut_Logo_blue.svg.png",
            title: "Pizza Hut",
            message: "Lorem ipsum dolor sit amet, consectetur...",
            status: "Success",
            time: "1 day ago"
        },
        {
            id: 5,
            img: "https://upload.wikimedia.org/wikipedia/sco/thumb/b/bf/KFC_logo.svg/1200px-KFC_logo.svg.png",
            title: "KFC",
            message: "Lorem ipsum dolor sit amet, consectetur...",
            status: "Success",
            time: "2 days ago"
        }
    ])
    const [checked, setChecked] = useState(true)
    return (
        <div className='absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl overflow-hidden z-50 border border-gray-200'>
            <div className='p-4 border-b border-gray-200 flex justify-between items-center'>
                <h3 className='font-semibold text-gray-800'>Notifications</h3>
                <button onClick={onClose} className='text-gray-500 hover:text-gray-700'>
                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                    </svg>
                </button>
            </div>

            <svg className="hidden" xmlns="http://www.w3.org/2000/svg">
                <symbol id="unchecked-icon" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="m19,9.09v-3.09c0-.55-.45-1-1-1h-3.09l-2.21-2.21c-.39-.39-1.02-.39-1.41,0l-2.21,2.21h-3.09c-.55,0-1,.45-1,1v3.09l-2.21,2.21c-.39.39-.39,1.02,0,1.41l2.21,2.21v3.09c0,.55.45,1,1,1h3.09l2.21,2.21c.2.2.45.29.71.29s.51-.1.71-.29l2.21-2.21h3.09c.55,0,1-.45,1-1v-3.09l2.21-2.21c.39-.39.39-1.02,0-1.41l-2.21-2.21Zm-1.71,4.71c-.19.19-.29.44-.29.71v2.5h-2.5c-.27,0-.52.11-.71.29l-1.79,1.79-1.79-1.79c-.19-.19-.44-.29-.71-.29h-2.5v-2.5c0-.27-.11-.52-.29-.71l-1.79-1.79,1.79-1.79c.19-.19.29-.44.29-.71v-2.5h2.5c.27,0,.52-.11.71-.29l1.79-1.79,1.79,1.79c.19.19.44.29.71.29h2.5v2.5c0,.27.11.52.29.71l1.79,1.79-1.79,1.79Z"></path>
                </symbol>
                <symbol id="checked-icon" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="m19,9.09v-3.09c0-.55-.45-1-1-1h-3.09l-2.21-2.21c-.39-.39-1.02-.39-1.41,0l-2.21,2.21h-3.09c-.55,0-1,.45-1,1v3.09l-2.21,2.21c-.39.39-.39,1.02,0,1.41l2.21,2.21v3.09c0,.55.45,1,1,1h3.09l2.21,2.21c.2.2.45.29.71.29s.51-.1.71-.29l2.21-2.21h3.09c.55,0,1-.45,1-1v-3.09l2.21-2.21c.39-.39.39-1.02,0-1.41l-2.21-2.21Zm-1.71,4.71c-.19.19-.29.44-.29.71v2.5h-2.5c-.27,0-.52.11-.71.29l-1.79,1.79-1.79-1.79c-.19-.19-.44-.29-.71-.29h-2.5v-2.5c0-.27-.11-.52-.29-.71l-1.79-1.79,1.79-1.79c.19-.19.29-.44.29-.71v-2.5h2.5c.27,0,.52-.11.71-.29l1.79-1.79,1.79,1.79c.19.19.44.29.71.29h2.5v2.5c0,.27.11.52.29.71l1.79,1.79-1.79,1.79Z"></path>
                    <path d="M11 12.59 9.71 11.29 8.29 12.71 11 15.41 15.71 10.71 14.29 9.29 11 12.59z"></path>
                </symbol>
            </svg>
            <ul className='overflow-y-auto max-h-96'>
                {data.map((item) => (
                    <li key={item.id} className='px-4 py-3 hover:bg-gray-50 border-b border-gray-100'>
                        <Link to={"notification/${item.id}"}>
                           <div className='flex items-start gap-3'>
                            <img src={item.img} alt={item.title} className='w-10 h-10 rounded-full object-contain border border-gray-200 p-1' />
                            <div className='flex-1 min-w-0'>
                                <div className='flex justify-between items-start'>
                                    <h4 className='text-sm font-medium text-gray-900 truncate'>{item.title}</h4>
                                    <span className='text-xs text-gray-500'>{item.time}</span>
                                </div>
                                <p className='text-sm text-gray-500 truncate'>{item.message}</p>
                            </div>
                            <button className="inline-block">
                                <svg className="w-6 h-6"><use href={item.status === "Success" ?("#checked-icon"): ("#unchecked-icon")} /></svg>
                            </button>
                        </div>
                        </Link>
                    </li>
                ))}
            </ul>
            <div className='p-3 border-t border-gray-200'>
                <button className='w-full py-2.5 bg-blue-50 text-blue-600 font-medium rounded-md hover:bg-blue-100 transition-colors text-sm'>
                    Show All Activities
                </button>
            </div>
        </div>
    )
}

export default Notification