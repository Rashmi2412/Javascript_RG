var createUser = function (user) {
    return "User ".concat(user.name, " created successfully.");
};
var newUser = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    isActive: true,
};
console.log(createUser(newUser));
