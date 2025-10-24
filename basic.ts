type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const createUser = (user: User): string => {
  return `User ${user.name} created successfully.`;
};
const newUser: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  isActive: true,
};

console.log(createUser(newUser));