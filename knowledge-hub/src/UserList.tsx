import { useEffect, useState } from "react";

export const UserList = () => {
  const [users, setUsers] = useState<any>([]);
  const API = "https://jsonplaceholder.typicode.com/users";

  const getUserData = async () => {
    const data = await fetch(API);
    setUsers(await data.json());
  };
  console.log(users, "users!!!!!!!!");
  useEffect(() => {
    getUserData();
  }, []);
  return (
    <>
      {users.slice(0,7).map((user:any) => {
        return (
          <div>
            {user.id}
            {user.email}
            {user.name}
            {user.phone}
          </div>
        );
      })}
    </>
  );
};
