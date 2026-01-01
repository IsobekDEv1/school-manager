import Input from "./form/input/Input"
// import TeachersData from "../data/data.json"
import UsersList from "./user/UsersList"
import { useEffect, useState } from "react"

const Users = ({placeholder}) => {
  const [teachers, setTeachers] = useState([])
  useEffect(() => {
  const olibKel = async () => {
    const request = await fetch("/data/data.json");
    const data = await request.json();
    setTeachers(data.teachers);
  };
  olibKel();
}, []);


  return (
    <section>
      <div  style={{marginBottom:"clamp(1rem, 0.909rem + 0.45vw, 1.25rem)"}}>
      <Input placeholder={placeholder}/>
      </div>
      <UsersList teachers={teachers}/>
    </section>
  )
}

export default Users