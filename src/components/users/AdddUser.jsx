import React, { useState } from 'react'
import styless from './Adduser.module.css'
import Button from '../ui/Button'

const AdddUser = () => {

  const [userName, setUserName] = useState('')
  const [userAge, setUserAge] = useState('')
  const [users, setUsers] = useState([])


  const nameChangeHandler = (event) => {
    setUserName(event.target.value)
  }

  const ageChangeHandler = (event) => {
    setUserAge(event.target.value)
  }

  const addUserBtn = (e) => {
    e.preventDefault()
    const newUser = {
      name: userName,
      age: userAge,
      id: Math.random().toString()
    }
    setUsers(prevUsers => [...prevUsers], newUser)

    setUserName('')
    setUserAge('')
  }






  return (
    <div>
        <form className={styless.input}>
           
            <label htmlFor="userName">User name</label>
            <input placeholder='Введите ваше имя' id='userName' type="text" value={userName} onChange={nameChangeHandler}/>
            <label htmlFor="userAge">User age</label>
            <input placeholder='Введите ваш возраст' id='userAge' type="text" value={userAge} onChange={ageChangeHandler}/>
            <Button onClick={addUserBtn}>Add User</Button>
        </form>
        <div>
          {users.map(e => {
              <div key={e.id}>
                <p>{e.name}</p>
                <p>{e.age}</p>
              </div>
            })}
        </div>
    </div>
  )
}

export default AdddUser