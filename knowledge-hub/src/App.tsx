import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import { UserList } from "./UserList";

export const App: React.FC<any> = () => {
  const [name, setName] = useState("Venkatesh");
  const [num, senNum] = useState(0);
  const [email, setEmai] = useState();
  const handlClick = () => {
    if (num > 10) {
      alert("Limit reached!!!!");
    }
    senNum(num + 1);
  };
  const handleDecrement = () => {
    senNum(num - 1);
  };
  const loadAlert = () => {
    // alert("test use effect triggered!!!!!1");
  };
  useEffect(() => {
    loadAlert()
  }, []);
  return (
    <>
      I am {name}
      <br />
      My number is {num}
      <Button onClick={handlClick}> Inc</Button>
      <Button onClick={handleDecrement}> Dec</Button>
      <UserList />
    </>
  );
};
