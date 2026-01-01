const Input = ({placeholder}) => {
  return (
    <div className="max-w-205 border-gray-200 relative">
    <svg className="hidden" xmlns="http://www.w3.org/2000/svg">
        <symbol id="search-icon" width="16" height="16" fill="none"><path fill="#8A8A8A" d="M11.743 10.342a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 1 0 1.415-1.414l-3.85-3.85a1.022 1.022 0 0 0-.115-.1v.001ZM12 6.498a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z"/></symbol>
    </svg>
    <button className="absolute left-4 transition-all duration-200 ease-in-out top-1/2 -translate-y-1/2">
      <svg className="w-4 h-4 text-gray-500">
        <use href="#search-icon"/>
    </svg>
    </button>
      <input className="w-full pr-5 pl-12 py-4 font-medium text-sm text-blue-400 placeholder:text-gray-500" type="search" placeholder={placeholder}/>
    </div>
  )
}

export default Input