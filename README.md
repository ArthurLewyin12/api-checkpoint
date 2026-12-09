# API Checkpoint

A React app (create-react-app) that gets a list of users from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) API with **axios** and shows them on the screen.

![Screenshot of the app](screenshot.png)

## Run it

```bash
npm install
npm start      # http://localhost:3000
```

## What I did (the steps of the checkpoint)

1. Created the project with `npx create-react-app api-checkpoint`
2. Created `src/UserList.js`
3. Installed axios: `npm install axios`
4. Used the JSONPlaceholder API: `https://jsonplaceholder.typicode.com/users`
5. Got the data with axios inside `useEffect`
6. Saved the data in the `listOfUser` state with `useState`
7. Used `map` on `listOfUser` to show every user
8. Styled the app in `src/App.css`

## The main code

```js
const [listOfUser, setListOfUser] = useState([]);

useEffect(() => {
  const getUsers = async () => {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/users");
      setListOfUser(response.data);
    } catch (err) {
      setError("...");
    }
  };
  getUsers();
}, []);

return (
  <ul>
    {listOfUser.map((user) => (
      <li key={user.id}>{user.name}</li>
    ))}
  </ul>
);
```

- `useEffect` runs the request once, when the component is displayed (and again when you click "Try again" after an error)
- axios parses the JSON for us: the users are directly in `response.data`
- each user has a `key={user.id}` so React can follow the items of the list
- the request is cancelled with an `AbortController` if the component disappears before the answer (cleanup function of `useEffect`)

## What is shown for each user

- avatar with the initials (`LG` for Leanne Graham)
- name and username
- email, phone and website (clickable links)
- company name and its catchphrase
- street and city

## Extra

- **loading**: grey rows while the data arrives
- **error**: a clear message (server error with its code, or no connection) and a "Try again" button
- **search**: filter by name, username, city or company. If nothing matches: `No user matches "xyz".`
- **responsive**: one row per user with 4 columns on a computer, stacked on a phone

## Tests I did

- the 10 users are displayed
- search "romaguera": 2 users (Romaguera-Crona and Romaguera-Jacobson)
- search "xyz": the "no user matches" message
- wrong URL (I changed it for a moment): "The server answered with an error (404)." with the "Try again" button
- phone size (375 px): the information is stacked under the name
- no error in the console

## Built with

- React (create-react-app), `useState` and `useEffect`
- [axios](https://axios-http.com/)
- [Iconsax](https://iconsax.io/) icons (`iconsax-reactjs`)
- the Archivo font (Google Fonts)
