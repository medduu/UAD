/**
 * Mock users from the API reference.
 * @type {Array<object>}
 */
const users = [
  {
    user_id: 260,
    username: 'VCHar',
    password: '********',
    email: 'vchar@example.com',
    user_level_id: 1,
    created_at: '2020-09-12T06:56:41.000Z',
  },
  {
    user_id: 305,
    username: 'Donatello',
    password: '********',
    email: 'dona@example.com',
    user_level_id: 1,
    created_at: '2021-12-11T06:00:41.000Z',
  },
  {
    user_id: 3609,
    username: 'Anon5468',
    password: '********',
    email: 'x58df@example.com',
    user_level_id: 3,
    created_at: '2023-04-02T05:56:41.000Z',
  },
];

/**
 * Hides the password before the user is sent to a client.
 * @param {object} user - user object
 * @returns {object} user with a masked password
 */
const withoutPassword = (user) => ({...user, password: '********'});

/**
 * Gets all users.
 * @returns {Array<object>} users
 */
const getAllUsers = () => users.map(withoutPassword);

/**
 * Gets one user by id.
 * @param {string|number} id - user id
 * @returns {object|undefined} user or undefined if not found
 */
const getUserById = (id) => {
  const user = users.find((u) => u.user_id === Number(id));
  return user ? withoutPassword(user) : undefined;
};

/**
 * Adds a new user.
 * @param {object} data - username, password, email, optional user_level_id
 * @returns {object} the new user
 */
const addUser = (data) => {
  const newUser = {
    user_id: users.length ? Math.max(...users.map((u) => u.user_id)) + 1 : 1,
    username: data.username,
    password: data.password,
    email: data.email,
    user_level_id: data.user_level_id ?? 3,
    created_at: new Date().toISOString(),
  };
  users.push(newUser);
  return withoutPassword(newUser);
};

/**
 * Modifies an existing user.
 * @param {string|number} id - user id
 * @param {object} data - fields to change (username, password, email)
 * @returns {object|undefined} updated user or undefined if not found
 */
const modifyUser = (id, data) => {
  const user = users.find((u) => u.user_id === Number(id));
  if (!user) {
    return undefined;
  }
  if (data.username !== undefined) user.username = data.username;
  if (data.password !== undefined) user.password = data.password;
  if (data.email !== undefined) user.email = data.email;
  return withoutPassword(user);
};

/**
 * Deletes a user.
 * @param {string|number} id - user id
 * @returns {boolean} true if deleted, false if not found
 */
const deleteUser = (id) => {
  const index = users.findIndex((u) => u.user_id === Number(id));
  if (index === -1) {
    return false;
  }
  users.splice(index, 1);
  return true;
};

export {getAllUsers, getUserById, addUser, modifyUser, deleteUser};