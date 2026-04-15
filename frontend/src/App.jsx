import { useEffect, useState, useCallback } from "react";
import Container from "./components/Container";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Form from "./components/Form";
import Grid from "./components/Grid";
import { userInstance } from "./services/instance";

export default function App() {
  const [users, setUsers] = useState([]);
  const [onEdit, setOnEdit] = useState(null);

  const getUserData = useCallback(async () => {
    try {
      const result = await userInstance.get("/");
      setUsers(
        result.data.sort((a, b) => (a.firstname > b.firstname ? 1 : -1)),
      );
      //toast.success("Users selected successfully!");
    } catch (error) {
      console.log(error);
      toast.warning(error.message);
    }
  }, []);

  useEffect(() => {
    const getData = () => {
      getUserData();
    };

    getData();
  }, [getUserData]);

  return (
    <>
      <Container>
        <h2>Users</h2>
        <Form onEdit={onEdit} setOnEdit={setOnEdit} getUsers={getUserData} />
        <Grid users={users} setUsers={setUsers} setOnEdit={setOnEdit} />
      </Container>
      <ToastContainer autoClose={3000} position="bottom-left" />
    </>
  );
}
