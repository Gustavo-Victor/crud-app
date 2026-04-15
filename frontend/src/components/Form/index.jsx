import { useRef, useEffect } from "react";
import { FormContainer, InputArea, Input, Label, Button } from "./style";
import { toast } from "react-toastify";
import { userInstance } from "../../services/instance";

export default function Form({ onEdit, setOnEdit, getUsers }) {
  const ref = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = ref.current;
    // const dateObj = new Date(user.birthdate.value).toISOString().substring(0,10);
    // user.birthdate.value = dateObj;
    const userObj = {
      firstname: user.firstname.value,
      lastname: user.lastname.value,
      email: user.email.value,
      birthdate: user.birthdate.value.slice(0, 10),
    };
    if (
      !userObj.firstname ||
      !userObj.lastname ||
      !userObj.email ||
      !userObj.birthdate
    ) {
      toast.warn(`All the fields are required.`);
      return;
    }

    if (onEdit) {
      console.log("edit");
      console.log(userObj);
      try {
        const result = await userInstance.put(`/${onEdit.id}`, { ...userObj });
        console.log(result.data.message);
        toast.success(result.data.message);
      } catch (error) {
        console.log(error.data);
        toast.error(error.data.message);
      }
    } else {
      console.log("register");
      console.log(userObj);
      try {
        const result = await userInstance.post(`/`, { ...userObj });
        console.log(result);
        toast.success(result.data.message);
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }

    user.firstname.value = "";
    user.lastname.value = "";
    user.email.value = "";
    user.birthdate.value = "";
    setOnEdit(null);
    getUsers();
  };

  useEffect(() => {
    if (onEdit) {
      const userRef = ref.current;
      userRef.firstname.value = onEdit.firstname;
      userRef.lastname.value = onEdit.lastname;
      userRef.email.value = onEdit.email;
      userRef.birthdate.value = onEdit.birthdate;
    }
  }, [onEdit]);

  return (
    <FormContainer ref={ref} onSubmit={handleSubmit}>
      <InputArea>
        <Label htmlFor="firstname">First Name</Label>
        <Input type="text" name="firstname" id="firstname" placeHolder="Roberto" />
      </InputArea>
      <InputArea>
        <Label htmlFor="lastname">Last Name</Label>
        <Input type="text" name="lastname" id="lastname" placeHolder="Silva" />
      </InputArea>
      <InputArea>
        <Label htmlFor="email">Email</Label>
        <Input type="email" name="email" id="email" placeHolder="robertosilva@gmail.com" />
      </InputArea>
      <InputArea>
        <Label htmlFor="birthdate">Birth Date</Label>
        <Input
          type={onEdit ? "text" : "date"}
          name="birthdate"
          id="birthdate"
          placeHolder="dd/mm/YYYY"
        />
      </InputArea>
      <Button type="submit">Save</Button>
    </FormContainer>
  );
}
