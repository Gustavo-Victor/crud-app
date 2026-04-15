import { GridContainer, Table, TBody, THead, Tr, Th, Td } from "./style";
import { FaTrash, FaEdit } from "react-icons/fa";
import { userInstance } from "../../services/instance";
import { toast } from "react-toastify";

export default function Grid({ users, setUsers, setOnEdit }) {
  const handleDelete = async (id) => {
    if (!id || String(id).length == 0) return;
    console.log(id);

    try {
      const result = await userInstance.delete(`/${id}`);
      const updatedUsers = users.filter((user) => user.id !== id);
      setUsers(updatedUsers);
      toast.success(result.data.message);
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };

  const handleEdit = (user) => {
    setOnEdit(user);
  };

  return (
    <GridContainer>
      <Table>
        <THead>
          <Tr>
            <Th>First Name</Th>
            <Th>Last Name</Th>
            <Th className="email">Email</Th>
            <Th onlyWeb={true}>Birth Date</Th>
          </Tr>
        </THead>
        <TBody>
          {users.length > 0 &&
            users.map((user, index) => (
              <Tr key={`user${user.id}-${index}`}>
                <Td width="25%">{user.firstname}</Td>
                <Td width="25%">{user.lastname}</Td>
                <Td width="25%" className="email">
                  {user.email}
                </Td>
                <Td width="15%" onlyWeb>
                  {String(user.birthdate).substring(0,10)}
                </Td>
                <Td alignCenter className="icon edit">
                  <FaEdit onClick={() => handleEdit(user)} />
                </Td>
                <Td alignCenter className="icon delete">
                  <FaTrash onClick={() => handleDelete(user.id)} />
                </Td>
              </Tr>
            ))}
        </TBody>
      </Table>
    </GridContainer>
  );
}
