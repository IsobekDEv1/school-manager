const UsersList = ({teachers}) => {
  return (
    <article>
    <div className='overflow-x-auto'>
      <table className='w-full border-collapse'>
        <thead className='mb-4'>
          <tr className='border-b'>
            <th className='px-4 py-3 text-left text-sm font-medium text-gray-700'>Name</th>
            <th className='px-4 py-3 text-left text-sm font-medium text-gray-700'>Age</th>
            <th className='px-4 py-3 text-left text-sm font-medium text-gray-700'>Telegram Name or ID</th>
            <th className='px-4 py-3 text-left text-sm font-medium text-gray-700'>Subject</th>
            <th className='px-4 py-3 text-left text-sm font-medium text-gray-700'>Class</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((teacher, index) => (
            <tr
              key={teacher.id || index} // teacher.id bo'lsa yaxshi
              className={`border-b ${index % 2 === 0 ? 'bg-blue-50' : 'bg-white'} hover:bg-gray-50`}
            >
              <td className='px-4 py-3 text-sm text-gray-900'>
                {teacher.first_name} {teacher.last_name}
              </td>
              <td className='px-4 py-3 text-sm text-gray-600'>{teacher.age}</td>
              <td className='px-4 py-3 text-sm text-gray-600'>
                <a href={`mailto:${teacher.telegram_username || teacher.telegram_id}`} className="text-blue-600 hover:underline">
                  {teacher.telegram_username || teacher.telegram_id}
                </a>
              </td>
              <td className='px-4 py-3 text-sm text-gray-600'>{teacher.subject}</td>
              <td className='px-4 py-3 text-sm text-gray-600'>{teacher.class}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </article>
  )
}

export default UsersList