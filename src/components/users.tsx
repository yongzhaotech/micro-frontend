import { useActionState, startTransition, useRef, useState, useDeferredValue } from "react";
import { fetchUsers } from "../utils/api";
import type { User } from "../types";

const actionReducer = async (
  state: { users: User[] },
  action: { type: string; count: number },
) => {
  if (action.type === "LOAD_USERS") {
    const users = await fetchUsers(action.count);
    return { users: [...state.users, ...users] };
  }
  return state;
};

const Users = () => {
  const requestRef = useRef<number>(1);
  const [state, action, isPending] = useActionState(actionReducer, {
    users: [],
  });
  const [value, setValue] = useState(''); 
  const deferredValue = useDeferredValue(value);
  

  const loadUsers = () => {
    startTransition(() =>
      action({ type: "LOAD_USERS", count: requestRef.current++ }),
    );
  };

  return (
    <>
      <h1>Users</h1>
      <div className="flex justify-center gap-1 mb-4">
        <button onClick={loadUsers}>Load Users</button>
        <input value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
      <p>Deferred Value: {deferredValue}</p>
      {isPending && <p>Action is pending...</p>}
      <ul>
        {state.users.map((user: User, index: number) => (
          <li key={index}>{user.name}</li>
        ))}
      </ul>
    </>
  );
};

export default Users;
